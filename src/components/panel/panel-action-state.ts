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

/** Result of a delete form (posts, contact requests). `rejected`: not signed in as an admin. */
export type DeleteState = { status: "idle" | "rejected" | "error" };

export type DeleteAction = (state: DeleteState, formData: FormData) => Promise<DeleteState>;

/** Settings form for the site phone. `saved` echoes the stored value (`""` = default number). */
export type SitePhoneFormState = {
  status: "idle" | "saved" | "invalid" | "error" | "rejected";
  attempt: number;
  value: string;
  error?: "too_long" | "invalid";
};

export type SitePhoneAction = (state: SitePhoneFormState, formData: FormData) => Promise<SitePhoneFormState>;
