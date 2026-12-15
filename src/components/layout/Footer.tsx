export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="font-mono text-xs sm:text-sm text-zinc-400">
          © {new Date().getFullYear()}{" "}
          <a
            href="https://linktr.ee/marcusnatrielli"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-brand-accent transition-colors"
          >
            Marcus Natrielli
          </a>
        </p>
      </div>
    </footer>
  );
}
