"use client"
import { motion, useScroll, useSpring } from "framer-motion"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import DSAAchievements from "@/components/dsa-achievements"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 z-50 origin-left"
        style={{ scaleX }}
      />

      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <DSAAchievements />
      <Contact />
      <Footer />
    </div>
  )
}
