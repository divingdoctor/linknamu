import ThemeToggle from "@/components/ThemeToggle";

// 더미 데이터 (실제 데이터는 추후 연동 예정)
const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  avatarUrl: "https://i.pravatar.cc/200",
};

const links = [
  { id: "1", title: "링크 카드 1", url: "https://example.com/1" },
  { id: "2", title: "링크 카드 2", url: "https://example.com/2" },
  { id: "3", title: "링크 카드 3", url: "https://example.com/3" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 transition-colors dark:bg-gray-900">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8 px-4 py-12 sm:py-16">
        <div className="flex w-full justify-end">
          <ThemeToggle />
        </div>

        {/* 상단: 원형 프로필 사진, 이름, 한 줄 소개 */}
        <header className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt={`${profile.name} 프로필 사진`}
            className="h-28 w-28 rounded-full border border-gray-200 object-cover dark:border-gray-700"
          />
          <h1 className="mt-4 text-xl font-bold text-gray-900 dark:text-gray-100">{profile.name}</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{profile.bio}</p>
        </header>

        {/* 하단: 링크 카드 세로 배치 */}
        <section aria-label="링크 목록" className="flex w-full flex-col gap-3">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full rounded-xl border border-gray-200 bg-white px-5 py-4 text-center font-medium text-gray-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            >
              {link.title}
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
