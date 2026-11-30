import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
};

export default function LinkCard({ link }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,53,15,0.25)] backdrop-blur-md transition duration-300 hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgba(120,53,15,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:shadow-none dark:hover:bg-white/10"
    >
      {link.title}
    </a>
  );
}
