import Link from "next/link";
import { formatPostDate, postHref } from "@/content/blog";
import { cn } from "@/lib/cn";
import type { Post } from "@/modules/blog";
import { DeletePostButton } from "./DeletePostButton";
import type { DeletePostAction } from "./panel-action-state";
import { statusLabels } from "./post-editor-defaults";
import { localeLabels } from "./post-editor-labels";

type PostListProps = {
  posts: Post[];
  deleteAction: DeletePostAction;
};

/** Every post, drafts included, with its status and edit/delete actions. */
export function PostList({ posts, deleteAction }: PostListProps) {
  if (posts.length === 0) {
    return <p className="rounded-card border border-border bg-surface p-5">Todavía no hay artículos.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-border rounded-card border border-border bg-surface">
      {posts.map((post) => (
        <li key={post.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-1">
            <Link href={`/panel/${post.id}`} className="font-display text-lg font-bold text-ink no-underline hover:text-accent">
              {post.title}
            </Link>
            <span className="text-meta text-ink-muted">
              {localeLabels[post.locale]} · {post.category} · {formatPostDate("es", post.publishedAt)}
            </span>
          </div>
          <span
            className={cn(
              "rounded-full px-3 py-0.5 text-meta font-bold",
              post.status === "published" ? "border border-success text-success" : "bg-surface-sand text-ink",
            )}
          >
            {statusLabels[post.status]}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/panel/${post.id}`} className="inline-flex min-h-11 items-center rounded-md px-3 font-semibold">
              Editar<span className="sr-only"> «{post.title}»</span>
            </Link>
            {post.status === "published" && (
              <Link href={postHref(post)} className="inline-flex min-h-11 items-center rounded-md px-3 font-semibold">
                Ver<span className="sr-only"> «{post.title}» en la web</span>
              </Link>
            )}
            <DeletePostButton action={deleteAction} postId={post.id} postTitle={post.title} />
          </div>
        </li>
      ))}
    </ul>
  );
}
