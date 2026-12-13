"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

interface WordImage {
  src: string;
  alt?: string;
  shape?: "circle" | "oval";
}

interface WordPart {
  text?: string;
  em?: boolean;
  gold?: boolean;
  image?: WordImage;
  lineBreak?: boolean;
}

interface RevealWordsProps {
  text?: string;
  parts?: WordPart[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  step?: number;
}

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

  let index = 0;
  const nodes: React.ReactNode[] = [];

  source.forEach((part, partIndex) => {
    if (part.lineBreak) {
      nodes.push(<br key={`br-${partIndex}`} />);
      return;
    }

    if (part.image) {
      const { src, alt = "", shape = "circle" } = part.image;
      const shapeClass =
        shape === "oval"
          ? "h-[1.21em] w-[2.29em] rounded-full"
          : "h-[1.68em] w-[1.68em] rounded-full";
      nodes.push(
        <span
          key={`img-${partIndex}`}
          className="reveal-word mx-[0.14em] inline-block align-middle"
          style={{ transitionDelay: `${delay + index * step}ms` }}
        >
          <Image
            src={src}
            alt={alt}
            width={shape === "oval" ? 440 : 320}
            height={shape === "oval" ? 232 : 320}
            sizes="(min-width: 768px) 12vw, 20vw"
            className={`${shapeClass} -my-[0.28em] object-cover`}
          />
        </span>,
      );
      index += 1;
      return;
    }

    const words = (part.text ?? "").split(" ").filter(Boolean);
    words.forEach((word) => {
      const wordClass = `reveal-word${part.gold ? " text-gold" : ""}`;
      const style = { transitionDelay: `${delay + index * step}ms` };
      nodes.push(
        <span key={`w-${index}`}>
          {part.em ? (
            <em className={wordClass} style={style}>
              {word}
            </em>
          ) : (
            <span className={wordClass} style={style}>
              {word}
            </span>
          )}{" "}
        </span>,
      );
      index += 1;
    });
  });

  return (
    <Tag ref={ref as never} className={`reveal-words ${className}`}>
      {nodes}
    </Tag>
  );
}
