"use client";

import { useEffect, useRef } from "react";

interface WordPart {
  text: string;
  em?: boolean;
  gold?: boolean;
}

interface RevealWordsProps {
  text?: string;
  parts?: WordPart[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  step?: number;
}

type Word = { word: string; em: boolean; gold: boolean };

export function RevealWords({
  text,
  parts,
  className = "",
  as: Tag = "h2",
  delay = 0,
  step = 55,
}: RevealWordsProps) {
  const ref = useRef<HTMLElement | null>(null);

  const source: WordPart[] = parts ?? [{ text: text ?? "" }];
  const words: Word[] = source.flatMap((part) =>
    part.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({
        word,
        em: Boolean(part.em),
        gold: Boolean(part.gold),
      })),
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={`reveal-words ${className}`}>
      {words.map((item, index) => {
        const className = `reveal-word${item.gold ? " text-gold" : ""}`;
        const style = { transitionDelay: `${delay + index * step}ms` };
        return (
          <span key={`${item.word}-${index}`}>
            {item.em ? (
              <em className={className} style={style}>
                {item.word}
              </em>
            ) : (
              <span className={className} style={style}>
                {item.word}
              </span>
            )}
            {index < words.length - 1 ? " " : null}
          </span>
        );
      })}
    </Tag>
  );
}
