import { profile } from '../data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-rule bg-bg">
      <div className="flex flex-col justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row sm:items-center md:px-10 lg:px-14 xl:px-20">
        <p>© {year} {profile.name}</p>
        <p className="font-mono">React · Vite · Tailwind CSS · MIT</p>
      </div>
    </footer>
  );
}
