import type { Schema, Struct } from '@strapi/strapi';

export interface GalleryGalleryItem extends Struct.ComponentSchema {
  collectionName: 'components_gallery_gallery_items';
  info: {
    description: '';
    displayName: 'Gallery Item';
    icon: 'picture';
  };
  attributes: {
    description: Schema.Attribute.String;
    item: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface LinksLinks extends Struct.ComponentSchema {
  collectionName: 'components_links_links';
  info: {
    description: '';
    displayName: 'links';
    icon: 'link';
  };
  attributes: {
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'https://'>;
  };
}

export interface SeoSeo extends Struct.ComponentSchema {
  collectionName: 'components_seo_seos';
  info: {
    description: '';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'gallery.gallery-item': GalleryGalleryItem;
      'links.links': LinksLinks;
      'seo.seo': SeoSeo;
    }
  }
}
