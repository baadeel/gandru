import {
  formatPostBody,
  POST_CATEGORIES,
  type Post,
  type PostImage,
  type PostStatus,
} from "@/modules/blog";
import type { PostEditorValues, TranslationOption } from "./panel-action-state";

export const statusLabels: Record<PostStatus, string> = {
  draft: "Borrador",
  published: "Publicado",
};

/** Posts that can be picked as the original of a translation (every post but the one being edited). */
export function translationOptions(posts: Post[], exceptId?: string): TranslationOption[] {
  return posts
    .filter((post) => post.id !== exceptId)
    .map((post) => ({ id: post.id, title: post.title, locale: post.locale }));
}

/** Editor values for an existing post; "Traducción de" points at its translation in the other language. */
export function editorValuesFromPost(post: Post, allPosts: Post[]): PostEditorValues {
  const translation = allPosts.find(
    (item) => item.id !== post.id && item.locale !== post.locale && item.translationKey === post.translationKey,
  );
  return {
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    body: formatPostBody(post.body),
    category: post.category,
    publishedOn: post.publishedAt.slice(0, 10),
    coverImageSrc: post.coverImage.src,
    coverImageAlt: post.coverImage.alt,
    seoTitle: post.seoTitle ?? "",
    seoDescription: post.seoDescription ?? "",
    locale: post.locale,
    translationOf: translation?.id ?? "",
  };
}

/** Editor values for a new post: first topic and first library image. */
export function emptyEditorValues(images: PostImage[]): PostEditorValues {
  const [image] = images;
  return {
    title: "",
    slug: "",
    excerpt: "",
    body: "",
    category: POST_CATEGORIES[0],
    publishedOn: "",
    coverImageSrc: image?.src ?? "",
    coverImageAlt: image?.alt ?? "",
    seoTitle: "",
    seoDescription: "",
    locale: "es",
    translationOf: "",
  };
}
