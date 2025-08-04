"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://e-commerce-frontend-ten-omega.vercel.app/",
    githubUrl: "https://github.com/Manoj-Kr24/e-commerce",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    title: "Real-Time Chat App",
    description:
      "A modern chat application with real-time messaging, user authentication, and beautiful UI built with MERN stack.",
    tech: ["MERN", "Socket.IO", "Chakra UI"],
    liveUrl: "https://chat-app-z4wg.onrender.com/",
    githubUrl: "https://github.com/Manoj-Kr24/Chat-App",
    gradient: "from-green-500 to-teal-500",
  },
  {
    title: "Python DNS Resolver",
    description:
      "A custom DNS resolver implementation in Python using socket programming to resolve domain names to IP addresses.",
    tech: ["Python", "Socket Programming"],
    githubUrl: "https://github.com/Manoj-Kr24/Domain-Name-System",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "To-Do List App",
    description:
      "A clean and intuitive task management application with add, edit, delete functionality and responsive design.",
    tech: ["React", "Tailwind CSS"],
    githubUrl: "https://github.com/Manoj-Kr24/Todo-App",
    gradient: "from-pink-500 to-rose-500",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Some of my recent work and personal projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-full h-2 bg-gradient-to-r ${project.gradient} rounded-t-lg mb-4`} />
                  <CardTitle className="text-xl group-hover:text-blue-500 transition-colors">{project.title}</CardTitle>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <Button asChild size="sm">
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" size="sm">
                      <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
