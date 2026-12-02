"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type LinkListProps = {
  links: LinkItem[];
};

export default function LinkList({ links }: LinkListProps) {
  // 데이터를 받기 전에는 빈 객체이므로 모든 카드가 0회로 표시됨
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
  useEffect(() => {
    let cancelled = false;

    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`클릭 수 조회 실패 (${res.status})`);
        return res.json() as Promise<{ counts: Record<string, number> }>;
      })
      .then((data) => {
        if (!cancelled) setCounts(data.counts);
      })
      .catch((error) => console.error(error));

    return () => {
      cancelled = true;
    };
  }, []);

  // 카드 클릭 시 화면은 즉시 +1 하고, 서버 값으로 한 번 더 맞춤
  const handleClick = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 새 탭으로 이동해도 요청이 끝까지 전송되도록
    })
      .then((res) => {
        if (!res.ok) throw new Error(`클릭 저장 실패 (${res.status})`);
        return res.json() as Promise<{ id: string; count: number }>;
      })
      .then((data) => {
        setCounts((prev) => ({ ...prev, [data.id]: data.count }));
      })
      .catch((error) => console.error(error));
  };

  return (
    <section aria-label="링크 목록" className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          link={link}
          clicks={counts[link.id] ?? 0}
          onClick={handleClick}
        />
      ))}
    </section>
  );
}
