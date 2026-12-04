import { cn } from "@/lib/cn";

type SignOutButtonProps = {
  action: () => Promise<void>;
  className?: string;
};

/** "Salir": a plain form, so it works before JavaScript loads. */
export function SignOutButton({ action, className }: SignOutButtonProps) {
  return (
    <form action={action}>
      <button type="submit" className={cn("cursor-pointer", className)}>
        Salir
      </button>
    </form>
  );
}
