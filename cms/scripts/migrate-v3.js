/**
 * Import the Strapi 3 database at backend/.tmp/data.db into the Strapi 5
 * database at cms/.tmp/data.db.
 *
 * The v3 file is read directly. Content is written through Strapi 5 so
 * document ids, draft and published rows, components, and relations are
 * created by Strapi. Media bytes must already be in cms/public/uploads
 * under the same filenames stored in upload_file.url. Strapi 5 serves
 * those files from its own public directory, so copy or symlink
 * backend/public/uploads there before running.
 *
 * Run from cms/ with both Strapi apps stopped: npm run migrate:v3
 */

"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");
const { compileStrapi, createStrapi } = require("@strapi/strapi");

const CMS_ROOT = path.join(__dirname, "..");
const SOURCE_DB = path.join(CMS_ROOT, "..", "backend", ".tmp", "data.db");
const TARGET_DB = path.join(CMS_ROOT, ".tmp", "data.db");
const BACKUP_DB = path.join(CMS_ROOT, ".tmp", "data.db.pre-migrate");
const UPLOADS_DIR = path.join(CMS_ROOT, "public", "uploads");

const POST_TYPES = new Set(["blog", "project", "release", "community"]);
const PUBLIC_ACTIONS = [
  "api::post.post.find",
  "api::post.post.findOne",
  "api::author.author.find",
  "api::author.author.findOne",
  "api::tag.tag.find",
  "api::tag.tag.findOne",
  "plugin::users-permissions.user.me",
];

const linksSchema = require("../src/components/links/links.json");
const linkUrlPattern = new RegExp(linksSchema.attributes.url.regex);

function toMillis(value) {
  if (value == null || value === "") return null;
  if (typeof value === "number") return value;
  if (typeof value === "string" && /^\d+$/.test(value)) return Number(value);
  const parsed = new Date(value).getTime();
  if (Number.isNaN(parsed)) {
    throw new Error(`Unreadable date: ${value}`);
  }
  return parsed;
}

function toDate(value) {
  const millis = toMillis(value);
  return millis == null ? null : new Date(millis);
}

function parseJson(value, label) {
  if (value == null || value === "") return null;
  if (typeof value === "object") return value;
  try {
    return JSON.parse(value);
  } catch (error) {
    throw new Error(`Invalid JSON in ${label}: ${error.message}`);
  }
}

function uploadPath(url) {
  if (typeof url !== "string" || !url.startsWith("/uploads/")) {
    throw new Error(`Upload URL is not a local /uploads path: ${url}`);
  }
  return path.join(UPLOADS_DIR, url.slice("/uploads/".length));
}

function normalizeLinkUrl(url) {
  if (typeof url === "string" && linkUrlPattern.test(url)) {
    return { url, rewritten: false };
  }
  const match =
    typeof url === "string"
      ? url.match(/src=["'](https?:\/\/[^"']+)["']/i)
      : null;
  if (match && linkUrlPattern.test(match[1])) {
    return { url: match[1], rewritten: true };
  }
  throw new Error(
    `Link URL does not match the links component pattern: ${url}`,
  );
}

function groupRows(rows, key) {
  const grouped = new Map();
  for (const row of rows) {
    const group = grouped.get(row[key]) || [];
    group.push(row);
    grouped.set(row[key], group);
  }
  return grouped;
}

function indexBy(rows, key) {
  return new Map(rows.map((row) => [row[key], row]));
}

function loadSource() {
  if (!fs.existsSync(SOURCE_DB)) {
    throw new Error(`Strapi 3 database not found at ${SOURCE_DB}`);
  }

  const db = new Database(SOURCE_DB, { readonly: true, fileMustExist: true });
  const all = (sql) => db.prepare(sql).all();

  const source = {
    files: all("SELECT * FROM upload_file ORDER BY id"),
    users: all('SELECT * FROM "users-permissions_user" ORDER BY id'),
    tags: all("SELECT * FROM tags ORDER BY id"),
    authors: all("SELECT * FROM authors ORDER BY id"),
    posts: all("SELECT * FROM posts ORDER BY id"),
    links: indexBy(all("SELECT * FROM components_links_links"), "id"),
    galleryItems: indexBy(
      all("SELECT * FROM components_gallery_gallery_items"),
      "id",
    ),
    seo: indexBy(all("SELECT * FROM components_seo_seos"), "id"),
    postComponents: groupRows(
      all('SELECT * FROM posts_components ORDER BY post_id, "order", id'),
      "post_id",
    ),
    authorComponents: groupRows(
      all('SELECT * FROM authors_components ORDER BY author_id, "order", id'),
      "author_id",
    ),
    postAuthors: groupRows(
      all("SELECT * FROM authors_posts__posts_authors ORDER BY id"),
      "post_id",
    ),
    postTags: groupRows(
      all("SELECT * FROM posts_tags__tags_posts ORDER BY id"),
      "post_id",
    ),
    morphs: groupRows(
      all('SELECT * FROM upload_file_morph ORDER BY "order", id'),
      "related_id",
    ),
  };

  db.close();
  return source;
}

function morphsFor(source, relatedType, relatedId, field) {
  return (source.morphs.get(relatedId) || [])
    .filter((row) => row.related_type === relatedType && row.field === field)
    .sort((a, b) => a.order - b.order || a.id - b.id);
}

function preflight(source) {
  const problems = [];
  let rewrittenUrls = 0;

  if (!fs.existsSync(TARGET_DB)) {
    problems.push(
      `Strapi 5 database not found at ${TARGET_DB}. Start Strapi once so it can create the schema.`,
    );
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    problems.push(`Uploads directory not found at ${UPLOADS_DIR}`);
  }

  const fileIds = new Set(source.files.map((file) => file.id));
  for (const file of source.files) {
    try {
      if (!fs.existsSync(uploadPath(file.url)))
        problems.push(`Missing upload ${file.url}`);
      const formats = parseJson(file.formats, `upload_file ${file.id} formats`);
      if (formats) {
        for (const format of Object.values(formats)) {
          if (format?.url && !fs.existsSync(uploadPath(format.url))) {
            problems.push(`Missing upload derivative ${format.url}`);
          }
        }
      }
      parseJson(
        file.provider_metadata,
        `upload_file ${file.id} provider_metadata`,
      );
    } catch (error) {
      problems.push(error.message);
    }
    if (
      !file.hash ||
      !file.mime ||
      !file.name ||
      file.size == null ||
      !file.provider
    ) {
      problems.push(
        `upload_file ${file.id} is missing a required file attribute`,
      );
    }
  }

  for (const link of source.links.values()) {
    try {
      const normalized = normalizeLinkUrl(link.url);
      link.url = normalized.url;
      if (normalized.rewritten) rewrittenUrls += 1;
    } catch (error) {
      problems.push(`links ${link.id}: ${error.message}`);
    }
    if (!link.title) problems.push(`links ${link.id} is missing a title`);
  }

  for (const seo of source.seo.values()) {
    if (seo.description && seo.description.length > 160) {
      problems.push(`SEO ${seo.id} description is longer than 160 characters`);
    }
  }

  for (const tag of source.tags) {
    if (!tag.tag || tag.tag.length < 2 || tag.tag.length > 32) {
      problems.push(
        `tag ${tag.id} (${tag.tag}) is outside the 2-32 character limit`,
      );
    }
  }

  for (const author of source.authors) {
    if (!author.author_name)
      problems.push(`author ${author.id} is missing author_name`);
    if (morphsFor(source, "authors", author.id, "avatar").length === 0) {
      problems.push(
        `author ${author.id} (${author.author_name}) has no avatar`,
      );
    }
  }

  for (const post of source.posts) {
    if (!post.title || !post.slug || !post.published_date || !post.type) {
      problems.push(`post ${post.id} is missing a required field`);
    }
    if (post.title && post.title.length > 60) {
      problems.push(`post ${post.id} title is longer than 60 characters`);
    }
    if (post.type && !POST_TYPES.has(post.type)) {
      problems.push(`post ${post.id} has unknown type ${post.type}`);
    }
    for (const component of source.postComponents.get(post.id) || []) {
      if (
        component.field === "SEO" &&
        !source.seo.has(component.component_id)
      ) {
        problems.push(
          `post ${post.id} points at missing SEO component ${component.component_id}`,
        );
      }
      if (
        component.field === "links" &&
        !source.links.has(component.component_id)
      ) {
        problems.push(
          `post ${post.id} points at missing link component ${component.component_id}`,
        );
      }
    }
  }

  for (const [authorId, components] of source.authorComponents) {
    for (const component of components) {
      if (
        component.field === "link" &&
        !source.links.has(component.component_id)
      ) {
        problems.push(
          `author ${authorId} points at missing link component ${component.component_id}`,
        );
      }
      if (
        component.field === "gallery" &&
        !source.galleryItems.has(component.component_id)
      ) {
        problems.push(
          `author ${authorId} points at missing gallery component ${component.component_id}`,
        );
      }
    }
  }

  for (const rows of source.morphs.values()) {
    for (const morph of rows) {
      if (!fileIds.has(morph.upload_file_id)) {
        problems.push(
          `upload morph ${morph.id} points at missing file ${morph.upload_file_id}`,
        );
      }
    }
  }

  if (problems.length > 0) {
    throw new Error(
      `Source data failed preflight:\n${problems.slice(0, 40).join("\n")}`,
    );
  }

  return { rewrittenUrls };
}

function backupTarget() {
  if (!fs.existsSync(BACKUP_DB)) {
    fs.copyFileSync(TARGET_DB, BACKUP_DB);
    console.log(
      `Backed up the Strapi 5 database to ${path.relative(CMS_ROOT, BACKUP_DB)}`,
    );
  }
}

async function assertEmpty(app) {
  const counts = {
    files: await app.db.query("plugin::upload.file").count(),
    users: await app.db.query("plugin::users-permissions.user").count(),
    tags: await app.db.query("api::tag.tag").count(),
    authors: await app.db.query("api::author.author").count(),
    posts: await app.db.query("api::post.post").count(),
  };
  const present = Object.entries(counts).filter(([, count]) => count > 0);
  if (present.length > 0) {
    const summary = present
      .map(([name, count]) => `${name}=${count}`)
      .join(", ");
    throw new Error(
      `Strapi 5 already has content (${summary}). Refusing to import again. Restore ${path.relative(CMS_ROOT, BACKUP_DB)} over ${path.relative(CMS_ROOT, TARGET_DB)} before retrying.`,
    );
  }
}

async function restoreTimestamps(app, table, documentId, source) {
  await app.db
    .connection(table)
    .where({ document_id: documentId })
    .update({
      created_at: toMillis(source.created_at),
      updated_at: toMillis(source.updated_at),
    });

  if (source.published_at != null) {
    await app.db
      .connection(table)
      .where({ document_id: documentId })
      .whereNotNull("published_at")
      .update({ published_at: toMillis(source.published_at) });
  }
}

function statusFor(row) {
  return row.published_at == null ? "draft" : "published";
}

function cleanEmail(email) {
  if (typeof email !== "string") return undefined;
  const trimmed = email.trim();
  return trimmed || undefined;
}

async function createEntry(app, uid, sourceId, params) {
  try {
    const created = await app.documents(uid).create(params);
    if (!created?.documentId) {
      throw new Error("Strapi did not return a documentId");
    }
    return created;
  } catch (error) {
    const details = error?.details?.errors || error?.details;
    if (details) {
      console.error(JSON.stringify(details, null, 2));
    }
    throw new Error(
      `Failed to create ${uid} from source id ${sourceId}: ${error.message}`,
    );
  }
}

function componentList(rows, field, build) {
  const components = (rows || [])
    .filter((row) => row.field === field)
    .sort((a, b) => a.order - b.order || a.id - b.id)
    .map(build);
  return components.length > 0 ? components : undefined;
}

async function importFiles(app, source) {
  const fileIds = new Map();
  let done = 0;

  for (const file of source.files) {
    const createdAt = toDate(file.created_at);
    const created = await app.db.query("plugin::upload.file").create({
      data: {
        name: file.name,
        alternativeText: file.alternativeText,
        caption: file.caption,
        width: file.width,
        height: file.height,
        formats: parseJson(file.formats, `upload_file ${file.id} formats`),
        hash: file.hash,
        ext: file.ext,
        mime: file.mime,
        size: file.size,
        url: file.url,
        previewUrl: file.previewUrl,
        provider: file.provider,
        provider_metadata: parseJson(
          file.provider_metadata,
          `upload_file ${file.id} provider_metadata`,
        ),
        folderPath: "/",
        createdAt,
        updatedAt: toDate(file.updated_at),
        publishedAt: createdAt,
      },
    });

    if (!created?.id || !created.documentId) {
      throw new Error(
        `File ${file.id} was created without an id or documentId`,
      );
    }

    await restoreTimestamps(app, "files", created.documentId, file);
    fileIds.set(file.id, created.id);
    done += 1;
    if (done % 50 === 0 || done === source.files.length) {
      console.log(`Files ${done}/${source.files.length}`);
    }
  }

  return fileIds;
}

function mappedMediaId(fileIds, oldId, label) {
  const mapped = fileIds.get(oldId);
  if (!mapped)
    throw new Error(`${label} points at file ${oldId}, which was not imported`);
  return mapped;
}

async function importUsers(app, source) {
  const role = await app.db.query("plugin::users-permissions.role").findOne({
    where: { type: "authenticated" },
  });
  if (!role?.documentId)
    throw new Error(
      "Authenticated role was not found in the Strapi 5 database",
    );

  const placeholderPassword = crypto.randomBytes(24).toString("hex");
  const userIds = new Map();

  for (const user of source.users) {
    const created = await createEntry(
      app,
      "plugin::users-permissions.user",
      user.id,
      {
        data: {
          username: user.username,
          email: user.email,
          provider: user.provider || "local",
          password: placeholderPassword,
          confirmed: Boolean(user.confirmed),
          blocked: Boolean(user.blocked),
          role: role.documentId,
        },
      },
    );

    await app.db
      .connection("up_users")
      .where({ id: created.id })
      .update({ password: user.password });
    const stored = await app.db
      .connection("up_users")
      .where({ id: created.id })
      .first();
    if (stored.password !== user.password) {
      throw new Error(`Password hash was not preserved for ${user.username}`);
    }

    await restoreTimestamps(app, "up_users", created.documentId, user);
    userIds.set(user.id, created.documentId);
  }

  console.log(`Users ${source.users.length}`);
  return userIds;
}

async function importTags(app, source) {
  const tagIds = new Map();
  for (const tag of source.tags) {
    const created = await createEntry(app, "api::tag.tag", tag.id, {
      data: { tag: tag.tag },
      status: statusFor(tag),
    });
    await restoreTimestamps(app, "tags", created.documentId, tag);
    tagIds.set(tag.id, created.documentId);
  }
  console.log(`Tags ${source.tags.length}`);
  return tagIds;
}

function linkComponents(source, rows) {
  return componentList(rows, "link", (row) => {
    const link = source.links.get(row.component_id);
    return { title: link.title, url: link.url };
  });
}

function postLinkComponents(source, rows) {
  return componentList(rows, "links", (row) => {
    const link = source.links.get(row.component_id);
    return { title: link.title, url: link.url };
  });
}

function galleryComponents(source, rows, fileIds) {
  return componentList(rows, "gallery", (row) => {
    const item = source.galleryItems.get(row.component_id);
    const media = morphsFor(
      source,
      "components_gallery_gallery_items",
      item.id,
      "item",
    );
    return {
      title: item.title,
      link: item.link,
      description: item.description,
      ...(media[0]
        ? {
            item: mappedMediaId(
              fileIds,
              media[0].upload_file_id,
              `gallery item ${item.id}`,
            ),
          }
        : {}),
    };
  });
}

async function importAuthors(app, source, fileIds, userIds) {
  const authorIds = new Map();

  for (const author of source.authors) {
    const components = source.authorComponents.get(author.id) || [];
    const avatars = morphsFor(source, "authors", author.id, "avatar").map(
      (morph) =>
        mappedMediaId(
          fileIds,
          morph.upload_file_id,
          `author ${author.id} avatar`,
        ),
    );
    const email = cleanEmail(author.email);
    const user = author.user == null ? undefined : userIds.get(author.user);
    if (author.user != null && !user) {
      throw new Error(
        `author ${author.id} points at user ${author.user}, which was not imported`,
      );
    }

    const created = await createEntry(app, "api::author.author", author.id, {
      data: {
        author_name: author.author_name,
        location: author.location,
        ...(email ? { email } : {}),
        avatar: avatars,
        ...(user ? { user } : {}),
        link: linkComponents(source, components),
        gallery: galleryComponents(source, components, fileIds),
      },
      status: statusFor(author),
    });
    await restoreTimestamps(app, "authors", created.documentId, author);
    authorIds.set(author.id, created.documentId);
  }

  console.log(`Authors ${source.authors.length}`);
  return authorIds;
}

function relationIds(rows, key, documents) {
  return (rows || []).map((row) => {
    const documentId = documents.get(row[key]);
    if (!documentId)
      throw new Error(`Missing imported document for ${key} ${row[key]}`);
    return documentId;
  });
}

async function importPosts(app, source, fileIds, authorIds, tagIds) {
  let done = 0;

  for (const post of source.posts) {
    const components = source.postComponents.get(post.id) || [];
    const seoRow = components.find((row) => row.field === "SEO");
    const seo = seoRow ? source.seo.get(seoRow.component_id) : null;
    const thumbnail = morphsFor(source, "posts", post.id, "thumbnail")[0];

    await createEntry(app, "api::post.post", post.id, {
      data: {
        title: post.title,
        published_date: toDate(post.published_date),
        slug: post.slug,
        body: post.body,
        skip_frontpage: Boolean(post.skip_frontpage),
        type: post.type,
        ...(thumbnail
          ? {
              thumbnail: mappedMediaId(
                fileIds,
                thumbnail.upload_file_id,
                `post ${post.id} thumbnail`,
              ),
            }
          : {}),
        authors: relationIds(
          source.postAuthors.get(post.id),
          "author_id",
          authorIds,
        ),
        tags: relationIds(source.postTags.get(post.id), "tag_id", tagIds),
        links: postLinkComponents(source, components),
        ...(seo ? { SEO: { description: seo.description } } : {}),
      },
      status: statusFor(post),
    }).then(async (created) => {
      await restoreTimestamps(app, "posts", created.documentId, post);
    });

    done += 1;
    if (done % 25 === 0 || done === source.posts.length) {
      console.log(`Posts ${done}/${source.posts.length}`);
    }
  }
}

async function enablePublicRead(app) {
  const publicRole = await app.db
    .query("plugin::users-permissions.role")
    .findOne({
      where: { type: "public" },
    });
  if (!publicRole)
    throw new Error("Public role was not found in the Strapi 5 database");

  for (const action of PUBLIC_ACTIONS) {
    const existing = await app.db
      .query("plugin::users-permissions.permission")
      .findOne({
        where: { action, role: publicRole.id },
      });
    if (!existing) {
      await app.db.query("plugin::users-permissions.permission").create({
        data: { action, role: publicRole.id },
      });
    }
  }
  console.log(`Public read permissions ${PUBLIC_ACTIONS.length}`);
}

async function countWhere(app, table, build) {
  const query = app.db.connection(table);
  build(query);
  const row = await query.count({ total: "*" }).first();
  return Number(row.total);
}

async function verify(app, source) {
  const failures = [];
  const expect = (label, actual, expected) => {
    if (actual !== expected)
      failures.push(`${label}: expected ${expected}, got ${actual}`);
  };

  const published = (rows) =>
    rows.filter((row) => row.published_at != null).length;

  expect(
    "files",
    await app.db.query("plugin::upload.file").count(),
    source.files.length,
  );
  expect(
    "users",
    await app.db.query("plugin::users-permissions.user").count(),
    source.users.length,
  );
  expect(
    "tag drafts",
    await app.db
      .query("api::tag.tag")
      .count({ where: { publishedAt: { $null: true } } }),
    source.tags.length,
  );
  expect(
    "published tags",
    await app.db
      .query("api::tag.tag")
      .count({ where: { publishedAt: { $notNull: true } } }),
    published(source.tags),
  );
  expect(
    "author drafts",
    await app.db
      .query("api::author.author")
      .count({ where: { publishedAt: { $null: true } } }),
    source.authors.length,
  );
  expect(
    "published authors",
    await app.db
      .query("api::author.author")
      .count({ where: { publishedAt: { $notNull: true } } }),
    published(source.authors),
  );
  expect(
    "post drafts",
    await app.db
      .query("api::post.post")
      .count({ where: { publishedAt: { $null: true } } }),
    source.posts.length,
  );
  expect(
    "published posts",
    await app.db
      .query("api::post.post")
      .count({ where: { publishedAt: { $notNull: true } } }),
    published(source.posts),
  );

  const draftAuthorLinks = await countWhere(
    app,
    "posts_authors_lnk as link",
    (query) => {
      query
        .join("posts as post", "post.id", "link.post_id")
        .whereNull("post.published_at");
    },
  );
  const draftTagLinks = await countWhere(
    app,
    "posts_tags_lnk as link",
    (query) => {
      query
        .join("posts as post", "post.id", "link.post_id")
        .whereNull("post.published_at");
    },
  );
  const sourceAuthorLinks = [...source.postAuthors.values()].reduce(
    (sum, rows) => sum + rows.length,
    0,
  );
  const sourceTagLinks = [...source.postTags.values()].reduce(
    (sum, rows) => sum + rows.length,
    0,
  );
  expect("draft post-author relations", draftAuthorLinks, sourceAuthorLinks);
  expect("draft post-tag relations", draftTagLinks, sourceTagLinks);

  const missingDocuments = await app.db
    .connection("files")
    .whereNull("document_id")
    .count({ total: "*" })
    .first();
  expect("files missing document_id", Number(missingDocuments.total), 0);

  const sample = source.posts.find((post) => {
    const thumbnail =
      morphsFor(source, "posts", post.id, "thumbnail").length > 0;
    const authors = (source.postAuthors.get(post.id) || []).length > 0;
    const tags = (source.postTags.get(post.id) || []).length > 0;
    const links = (source.postComponents.get(post.id) || []).some(
      (row) => row.field === "links",
    );
    return post.published_at != null && thumbnail && authors && tags && links;
  });

  if (!sample) {
    failures.push("No published post was available to spot-check");
  } else {
    const authorsById = indexBy(source.authors, "id");
    const tagsById = indexBy(source.tags, "id");
    const authorLinks = source.postAuthors.get(sample.id) || [];
    const tagLinks = source.postTags.get(sample.id) || [];
    const linkCount = (source.postComponents.get(sample.id) || []).filter(
      (row) => row.field === "links",
    ).length;
    const publishedAuthors = authorLinks.filter(
      (row) => authorsById.get(row.author_id)?.published_at != null,
    ).length;
    const publishedTags = tagLinks.filter(
      (row) => tagsById.get(row.tag_id)?.published_at != null,
    ).length;

    const populate = {
      authors: true,
      tags: true,
      thumbnail: true,
      links: true,
      SEO: true,
    };
    const [draft] = await app.documents("api::post.post").findMany({
      status: "draft",
      filters: { slug: sample.slug },
      populate,
    });
    const [publishedEntry] = await app.documents("api::post.post").findMany({
      status: "published",
      filters: { slug: sample.slug },
      populate,
    });

    expect(
      `${sample.slug} draft authors`,
      draft?.authors?.length ?? -1,
      authorLinks.length,
    );
    expect(
      `${sample.slug} draft tags`,
      draft?.tags?.length ?? -1,
      tagLinks.length,
    );
    expect(`${sample.slug} draft links`, draft?.links?.length ?? -1, linkCount);
    expect(`${sample.slug} draft thumbnail`, draft?.thumbnail?.id ? 1 : 0, 1);
    expect(
      `${sample.slug} published authors`,
      publishedEntry?.authors?.length ?? -1,
      publishedAuthors,
    );
    expect(
      `${sample.slug} published tags`,
      publishedEntry?.tags?.length ?? -1,
      publishedTags,
    );
    expect(
      `${sample.slug} published links`,
      publishedEntry?.links?.length ?? -1,
      linkCount,
    );
  }

  if (failures.length > 0) {
    throw new Error(`Import verification failed:\n${failures.join("\n")}`);
  }

  console.log("Verification matched the Strapi 3 database.");
}

async function main() {
  process.chdir(CMS_ROOT);

  const source = loadSource();
  console.log(
    `Source: ${source.files.length} files, ${source.users.length} users, ${source.tags.length} tags, ${source.authors.length} authors, ${source.posts.length} posts`,
  );
  const { rewrittenUrls } = preflight(source);
  if (rewrittenUrls > 0) {
    console.log(
      `Rewrote ${rewrittenUrls} link URL${rewrittenUrls === 1 ? "" : "s"} so they pass component validation`,
    );
  }
  backupTarget();

  console.log("Starting Strapi 5");
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  try {
    await assertEmpty(app);
    const fileIds = await importFiles(app, source);
    const userIds = await importUsers(app, source);
    const tagIds = await importTags(app, source);
    const authorIds = await importAuthors(app, source, fileIds, userIds);
    await importPosts(app, source, fileIds, authorIds, tagIds);
    await enablePublicRead(app);
    await verify(app, source);
    console.log("Migration finished.");
  } finally {
    await app.destroy();
  }
}

main().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
