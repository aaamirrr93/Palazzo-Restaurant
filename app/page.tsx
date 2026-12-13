import { Hero } from "@/features/home/components/Hero";
import { Statement } from "@/features/home/components/Statement";
import { Tonight } from "@/features/home/components/Tonight";
import { Kitchen } from "@/features/home/components/Kitchen";
import { FoggedWindow } from "@/features/home/components/FoggedWindow";
import { PrivateAndGift } from "@/features/home/components/PrivateAndGift";
import { BookATable } from "@/features/home/components/BookATable";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Tonight />
      <Kitchen />
      <FoggedWindow />
      <PrivateAndGift />
      <BookATable />
    </>
  );
}
