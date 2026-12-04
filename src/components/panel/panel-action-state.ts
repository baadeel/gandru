import type { PostFormErrors } from "@/modules/blog";

/** Editor values, as typed (also the defaults when editing a post). */
export type PostEditorValues = {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  publishedOn: string;
  coverImageSrc: string;
  coverImageAlt: string;
  seoTitle: string;
  seoDescription: string;
  /** "es" or "en". */
  locale: string;
  /** Id of the post in the other language this one translates, or "". */
  translationOf: string;
};

/** A post offered in "Traducción de". */
export type TranslationOption = { id: string; title: string; locale: string };

export type PostEditorState = {
  /** `rejected`: not signed in as an admin. `not_found`: the post was deleted meanwhile. */
  status: "idle" | "invalid" | "error" | "rejected" | "not_found";
  /** Increments on every submission; remounts the fields with the echoed values. */
  attempt: number;
  fieldErrors?: PostFormErrors;
  values?: PostEditorValues;
};

export const initialPostEditorState: PostEditorState = { status: "idle", attempt: 0 };

export type PostEditorAction = (state: PostEditorState, formData: FormData) => Promise<PostEditorState>;

export type DeletePostState = { status: "idle" | "rejected" | "error" };

export type DeletePostAction = (state: DeletePostState, formData: FormData) => Promise<DeletePostState>;
