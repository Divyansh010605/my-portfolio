import { profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 border-x border-rule px-5 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center md:px-8">
        <p>© {year} {profile.name.toUpperCase()}</p>
        <p>REACT · VITE · TAILWIND · MIT</p>
      </div>
    </footer>
  );
}
