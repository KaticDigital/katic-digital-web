export const metadata = {
  title: "Home - Open PRO",
  description: "Page description",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Workflows from "@/components/workflows";
import Features from "@/components/features";
import Testimonials from "@/components/testimonials";
import OurTeam from "@/components/our-team";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <PageIllustration />

      <section id="home">
        <Hero />
      </section>

      <section id="services">
        <Workflows />
      </section>

      <section id="about">
        <Features />
      </section>

      <section id="team">
        <OurTeam />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}
