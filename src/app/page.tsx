import ThemeToggle from "@/components/ThemeToggle";
import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fffaf3_0%,#ffe6cf_100%)] transition-colors dark:bg-[linear-gradient(180deg,#2a211b_0%,#1c1612_100%)]">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-14 px-8 py-14 sm:px-10 sm:py-20">
        <div className="flex w-full justify-end">
          <ThemeToggle />
        </div>

        {/* 상단: 원형 프로필 사진, 이름, 한 줄 소개 */}
        <ProfileHeader name={profile.name} bio={profile.bio} avatarUrl={profile.avatarUrl} />

        {/* 하단: 글래스 링크 카드 세로 배치 */}
        <section aria-label="링크 목록" className="flex w-full flex-col gap-5">
          {profile.links.map((link) => (
            <LinkCard key={link.id} link={link} />
          ))}
        </section>
      </div>
    </main>
  );
}
