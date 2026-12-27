import { Hero } from "@/components/Hero";
import Services from "@/components/Services";
import { Benefits } from "@/components/Benefits";
import { Faq } from "@/components/Faq";
import { Cta } from "@/components/Cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Benefits />
      <Faq />
      <Cta />
    </>
  );
}
