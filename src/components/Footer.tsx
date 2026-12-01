import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] py-8">
      <div className="shell flex flex-col gap-2 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.fullName}
        </p>
        <p>{site.location} · Desarrollo y sistemas</p>
      </div>
    </footer>
  );
}
