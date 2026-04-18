"use client"

import React from "react"
import { motion } from "framer-motion"
import { projects } from "@/data/portfolio"
import { Calendar, Briefcase } from "lucide-react"

const Projects = () => {
  return (
    <section id="projects" className="bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Professional Experience & Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            A timeline of my work and the projects I've been a part of (2025 → 2015).
          </motion.p>
        </div>

        <div className="relative mx-auto mt-20 max-w-4xl">
          {/* Vertical line */}
          <div className="absolute left-1/2 h-full w-1 -translate-x-1/2 bg-border hidden md:block" />

          <div className="space-y-16">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Side Content */}
                <div className="w-full md:w-5/12 text-center md:text-left">
                  <div
                    className={`rounded-2xl border border-border bg-background p-6 shadow-sm hover:shadow-md transition-shadow ${
                      index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    }`}
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-center md:justify-start gap-4">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        <Calendar className="mr-1 h-3 w-3" /> {project.year}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-bold text-muted-foreground">
                        <Briefcase className="mr-1 h-3 w-3" /> {project.company}
                      </span>
                    </div>

                    <h3 className="mb-4 text-xl font-bold leading-tight">{project.title}</h3>
                    <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-secondary px-2 py-1 text-xs font-medium text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Vertical line dot */}
                <div className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-primary border-4 border-background z-10 hidden md:block" />

                {/* Empty side for layout consistency */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
