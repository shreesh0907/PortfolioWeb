import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About, Skills, Journey, Education, Achievements } from "@/components/portfolio/Sections";
import { Projects } from "@/components/portfolio/Projects";
import { Profiles } from "@/components/portfolio/Profiles";
import { Contact, Footer } from "@/components/portfolio/Contact";

const title = "Shreesh Pandey — Full Stack Developer";
const description =
  "Portfolio of Shreesh Pandey, Full Stack Developer and CSE student at SRM Institute of Science and Technology.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Projects />
        <Profiles />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
