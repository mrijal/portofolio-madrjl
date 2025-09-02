"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ExternalLink, Github, ChevronDown } from "lucide-react"

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [expandedProject, setExpandedProject] = useState(null)

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const projects = [
    {
      id: 1,
      title: "E-Commerce Integration App",
      shortDescription: "A Web Application to manage stock and live sales with integration to E-Commerce.",
      description:
        "This application provides a seamless integration between in-store and online sales, allowing for real-time inventory management and order processing.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["PHP", "MySQL", "Bootstrap", "Laravel"],
      features: [
        "Inventory management system",
        "Real-time stock tracking",
        "E-Commerce Integration",
        "Order management dashboard",
      ],
      demoLink: "#",
      githubLink: "#",
      fullDescription:
        "This application provides a seamless integration between in-store and online sales, allowing for real-time inventory management and order processing. Built with PHP and Laravel for the backend, and MySQL for the database, it offers a user-friendly interface using Bootstrap. Key features include an inventory management system, real-time stock tracking, E-Commerce integration, and an order management dashboard.",
    },
    {
      id: 2,
      title: "Mobile Legend League Web Portal",
      shortDescription: "A web portal for managing Mobile Legends tournaments and player statistics.",
      description: "A web portal for managing Mobile Legends tournaments and player statistics.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["PHP", "MySQL", "Bootstrap", "Laravel"],
      features: [
        "Match Information",
        "Event Update",
        "Player Statistics",
        "Match Scheduling",
        "Team Management",
      ],
      demoLink: "#",
      githubLink: "#",
      fullDescription:
        "This web portal provides a comprehensive solution for managing Mobile Legends tournaments and player statistics. Built with PHP and Laravel for the backend and MySQL for the database, it offers a user-friendly interface using Bootstrap. Key features include tournament creation and management, player statistics tracking, match scheduling, and team management.",
    },
    {
      id: 3,
      title: "Klik Kompi Company Profile",
      shortDescription: "A comprehensive company profile website.",
      description: "A comprehensive company profile website with information about services, team, and contact details.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["Vue", "Express", "MongoDB"],
      features: [
        "Company Overview",
        "Product Showcase",
        "Service Details",
        "Contact Information",
        "Client Testimonials",
      ],
      demoLink: "#",
      githubLink: "#",
      fullDescription:
        "This company profile website provides a comprehensive overview of Klik Kompi, showcasing its services, team members, and contact information. Built with Vue for the frontend, Express for the backend, and MongoDB for the database, it offers a modern and responsive design. Key features include a company overview section, product showcase, detailed service descriptions, and client testimonials.",
    },
    {
      id: 4,
      title: "Profpreuneur Landing Page",
      shortDescription: "A landing page for an UMKM's digital product",
      description: "",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["PHP", "MySQL", "Bootstrap", "Laravel"],
      features: [
        "Responsive design",
        "User-friendly interface",
        "Service showcase",
        "Contact form",
        "Client testimonials",
      ],
      demoLink: "#",
      githubLink: "#",
      fullDescription:
        "This landing page for Profpreuneur showcases the digital products offered by the UMKM. Built with PHP and Laravel, it features a modern design and user-friendly interface. Key features include a service showcase, contact form, and client testimonials.",
    },
    {
      id: 5,
      title: "Enterprise Risk Management System",
      shortDescription: "A comprehensive risk management solution.",
      description: "A comprehensive risk management solution for enterprises.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["PHP", "MySQL", "Bootstrap", "Laravel"],
      features: ["Risk assessment", "Mitigation planning", "Compliance tracking", "Incident management", "Reporting and analytics"],
      demoLink: "#",
      githubLink: "#",
      fullDescription:
        "This enterprise risk management system provides a comprehensive solution for identifying, assessing, and mitigating risks. Built with PHP and Laravel, it features a modern design and user-friendly interface. Key features include risk assessment tools, mitigation planning, compliance tracking, incident management, and reporting and analytics.",
    },
  ]

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Portfolio
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={fadeIn}
            >
              <Card
                className={`group h-full cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  expandedProject === project.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-background/20 p-6 flex flex-col justify-end">
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-muted-foreground text-sm">{project.shortDescription}</p>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="p-6 border-t"
                      >
                        <div className="space-y-4">
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, i) => (
                              <Badge key={i} variant="secondary">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-semibold">Key Features:</h4>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                              {project.features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex gap-4 pt-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation()
                                window.open(project.githubLink, "_blank")
                              }}
                            >
                              <Github className="h-4 w-4 mr-2" />
                              Code
                            </Button>
                            <Button
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                window.open(project.demoLink, "_blank")
                              }}
                            >
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Demo
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation()
                                setSelectedProject(project)
                              }}
                            >
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="p-4 text-center">
                    <ChevronDown
                      className={`w-6 h-6 mx-auto transition-transform duration-300 ${
                        expandedProject === project.id ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{selectedProject.title}</DialogTitle>
              <DialogDescription>
                <div className="flex flex-wrap gap-2 mt-2 mb-4">
                  {selectedProject.tags.map((tag, i) => (
                    <Badge key={i} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <img
                src={selectedProject.image || "/placeholder.svg"}
                alt={selectedProject.title}
                className="w-full rounded-md object-cover aspect-video"
              />
              <p className="text-muted-foreground">{selectedProject.fullDescription}</p>
              <div className="space-y-4">
                <h4 className="font-semibold">Key Features:</h4>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-end gap-4 mt-4">
                <Button variant="outline" asChild>
                  <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    View Code
                  </a>
                </Button>
                <Button asChild>
                  <a href={selectedProject.demoLink} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  )
}
