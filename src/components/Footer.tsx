import { Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border py-6">
      <div className="mx-auto flex max-w-2xl items-center justify-center gap-1.5 px-4 text-sm text-muted-foreground">
        <span>Hecho con ♥ por</span>
        <a
          href="https://github.com/mauroorias"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-foreground hover:underline"
        >
          <Github className="h-3.5 w-3.5" />
          mauroorias
        </a>
        <span>·</span>
        <a
          href="https://github.com/mauroorias/blablatotext"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Ver código
        </a>
      </div>
    </footer>
  );
}
