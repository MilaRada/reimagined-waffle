import type { Schema, Struct } from '@strapi/strapi';

export interface ArticleBlocksGalleryBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_blocks_gallery_blocks';
  info: {
    displayName: 'Gallery Block';
  };
  attributes: {
    description: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
  };
}

export interface ArticleBlocksImageBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_blocks_image_blocks';
  info: {
    displayName: 'Image Block';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface ArticleBlocksQuoteBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_blocks_quote_blocks';
  info: {
    displayName: 'Quote Block';
  };
  attributes: {
    author: Schema.Attribute.Text;
    quote: Schema.Attribute.Text;
  };
}

export interface ArticleBlocksTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_blocks_text_blocks';
  info: {
    displayName: 'Text Block';
  };
  attributes: {
    text: Schema.Attribute.RichText;
  };
}

export interface MetaAltText extends Struct.ComponentSchema {
  collectionName: 'components_meta_alt_texts';
  info: {
    displayName: 'altText';
  };
  attributes: {
    altDescription: Schema.Attribute.Text;
    imageRef: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface MetaSeoMeta extends Struct.ComponentSchema {
  collectionName: 'components_meta_seo_metas';
  info: {
    displayName: 'seoMeta';
  };
  attributes: {
    canonical: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    MetaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
  };
}

export interface MetaTag extends Struct.ComponentSchema {
  collectionName: 'components_meta_tags';
  info: {
    displayName: 'tag';
  };
  attributes: {
    tags: Schema.Attribute.Text;
  };
}

export interface MetaUniversalLink extends Struct.ComponentSchema {
  collectionName: 'components_meta_universal_links';
  info: {
    displayName: 'universalLink';
  };
  attributes: {
    projectname: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'article-blocks.gallery-block': ArticleBlocksGalleryBlock;
      'article-blocks.image-block': ArticleBlocksImageBlock;
      'article-blocks.quote-block': ArticleBlocksQuoteBlock;
      'article-blocks.text-block': ArticleBlocksTextBlock;
      'meta.alt-text': MetaAltText;
      'meta.seo-meta': MetaSeoMeta;
      'meta.tag': MetaTag;
      'meta.universal-link': MetaUniversalLink;
    }
  }
}
