import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  clicks: number;
  onClick: (id: string) => void;
};

export default function LinkCard({ link, clicks, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => onClick(link.id)}
      className="relative block w-full rounded-2xl border border-white/60 bg-white/40 px-6 py-4 text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,53,15,0.25)] backdrop-blur-md transition duration-300 hover:bg-white/60 hover:shadow-[0_12px_28px_-12px_rgba(120,53,15,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300/70 dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:shadow-none dark:hover:bg-white/10"
    >
      {link.title}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal text-stone-500 dark:text-stone-400">
        {clicks}회
      </span>
    </a>
  );
}
