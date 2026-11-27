export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  avatarUrl?: string;
  links: LinkItem[];
};

// TODO: MongoDB에서 불러오도록 교체 (현재는 목업 데이터)
export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
  links: [
    { id: "1", title: "블로그", url: "https://example.com/blog" },
    { id: "2", title: "GitHub", url: "https://github.com" },
    { id: "3", title: "YouTube", url: "https://youtube.com" },
    { id: "4", title: "문의하기", url: "mailto:hello@example.com" },
  ],
};
