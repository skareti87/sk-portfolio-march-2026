import Hero from "@/components/Hero"
import Skills from "@/components/Skills"
import Certifications from "@/components/Certifications"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </div>
  )
}
