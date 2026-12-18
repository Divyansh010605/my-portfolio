import { profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule bg-paper py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 font-mono text-xs text-muted sm:flex-row sm:items-center md:px-10">
        <p>© {year} {profile.name}</p>
        <p>React · Vite · Tailwind CSS · MIT License</p>
      </div>
    </footer>
  );
}
