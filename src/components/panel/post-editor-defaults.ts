import { formatPostBody, POST_CATEGORIES, type Post, type PostImage, type PostStatus } from "@/modules/blog";
import type { PostEditorValues } from "./panel-action-state";

export const statusLabels: Record<PostStatus, string> = {
  draft: "Borrador",
  published: "Publicado",
};

/** Editor values for an existing post. */
export function editorValuesFromPost(post: Post): PostEditorValues {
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
  };
}
