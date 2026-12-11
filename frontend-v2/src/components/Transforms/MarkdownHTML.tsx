"use client";

import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkUnwrapImages from "remark-unwrap-images";

import { resolveMediaUrl } from "@/lib/cms";

import { CodeBlock } from "./CodeBlock";
import { Media } from "./Media";

export type MarkdownHTMLProps = {
  source: string;
};

/** @deprecated Prefer importing `resolveMediaUrl` from `@/lib/cms`. */
export { resolveMediaUrl };

const markdownComponents: Components = {
  // SyntaxHighlighter already renders a <pre>; unwrap react-markdown's wrapper.
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children }) => {
    const match = /language-(\w+)/.exec(className ?? "");
    if (match) {
      return (
        <CodeBlock
          language={match[1]}
          value={String(children).replace(/\n$/, "")}
        />
      );
    }

    return <code className={className}>{children}</code>;
  },
  img: ({ src, alt }) => {
    const href = typeof src === "string" ? src : "";
    return <Media src={resolveMediaUrl(href)} alt={alt ?? ""} />;
  },
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ),
  // Iframe fallback markup is RAWTEXT in the browser, so entity-encoded
  // children hydrate differently from the React text. Embeds do not need it.
  iframe: ({ node: _node, children: _children, ...props }) => (
    <iframe {...props} />
  ),
};

export const MarkdownHTML = ({ source }: MarkdownHTMLProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkUnwrapImages]}
      rehypePlugins={[rehypeRaw]}
      components={markdownComponents}
    >
      {source}
    </ReactMarkdown>
  );
};
