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
  name: "김병권",
  bio: "응급의학과 전문의 · 잠수의학 연구자 · 제주한라대학교 교수",
  links: [
    { id: "1", title: "위키백과", url: "https://ko.wikipedia.org/wiki/%EA%B9%80%EB%B3%91%EA%B6%8C_(%EC%9E%A0%EC%88%98%EC%9D%98%EC%82%AC)" },
    { id: "2", title: "나무위키", url: "https://namu.wiki/w/%EA%B9%80%EB%B3%91%EA%B6%8C" },
    { id: "3", title: "저서 『잠수의학』 (리디북스)", url: "https://ridibooks.com/books/3909000003" },
    { id: "4", title: "알라딘 저자 소개", url: "https://www.aladin.co.kr/author/wauthor_overview.aspx?AuthorSearch=@7173232" },
    { id: "5", title: "의협신문 『잠수의학』 소개", url: "https://doctorsnews.co.kr/news/articleView.html?idxno=132850" },
  ],
};
