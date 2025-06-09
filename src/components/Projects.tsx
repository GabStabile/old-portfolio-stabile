import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";


const Projects = () => {
  const projects = [
    {
      title: "Landing Page",
      description:
        "Landing page created for an electrical installations company. Automated SEO applied with a focus on conversion, ranked in search engines (Google, etc.), developed with responsive design, React, and TypeScript.",
      image: "/images-uploads/rtinstalacoes.png",
      technologies: ["React", "HTML5", "CSS3", "SEO"],
      liveUrl: "https://www.rtinstalacoes.com.br/",
      githubUrl: "#",
    },
    {
      title: "Gestão Financeira - Mobile",
      description:
        "I created the UI/UX and developed the front end of the financial system. It was developed with React on the front end and NodeJS on the back end with a focus on mobile usage.",
      image: "/images-uploads/gestaofinanceira-mobile.png",
      technologies: ["React", "HTML5", "CSS3", "JavaScript", "NodeJS"],
      liveUrl: "https://financeiro.atlasoft.com.br/",
      githubUrl: "#",
    },
    {
      title: "Landing page",
      description:
        "Landing page created for an Security company. Automated SEO applied with a focus on conversion, ranked in search engines (Google, etc.), developed with responsive design, React, and TypeScript.",
      image: "/images-uploads/7serv.png",
      technologies: ["React", "HTML5", "CSS3", "SEO"],
      liveUrl: "https://www.grupo7serv.com.br/",
      githubUrl: "#",
    },
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Here are some of my projects that showcase my skills and passion for
            frontend development and designer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card
                key={project.title}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="outline" size="sm" className="w-full">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm">
                        <Github className="w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
