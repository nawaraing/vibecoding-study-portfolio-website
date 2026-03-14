import About from "@/components/About";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="pt-16">
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
