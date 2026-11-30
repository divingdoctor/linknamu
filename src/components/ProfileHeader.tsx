type ProfileHeaderProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

const avatarClass =
  "h-28 w-28 rounded-full ring-4 ring-white/80 shadow-[0_20px_40px_-14px_rgba(180,83,9,0.45),inset_0_-4px_10px_rgba(120,53,15,0.12)] sm:h-32 sm:w-32 dark:ring-white/10";

export default function ProfileHeader({ name, bio, avatarUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatarUrl ? (
        // 외부 이미지 도메인 설정 없이 쓰기 위해 일반 img 사용
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarUrl} alt={`${name} 프로필 사진`} className={`${avatarClass} object-cover`} />
      ) : (
        <div
          aria-hidden="true"
          className={`${avatarClass} flex items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#fff7ed_0%,#fdba74_55%,#ea8a4b_100%)] text-4xl font-semibold text-white [text-shadow:0_2px_8px_rgba(120,53,15,0.35)]`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">{name}</h1>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
