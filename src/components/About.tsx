import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

const About = () => {
  const technologies = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Git",
    "Figma",
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Aplica a animação de surgir debaixo pra cima */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
          >
            <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>

            <Card className="p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-semibold mb-4">
                    Passionate Frontend Developer
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    I'm a creative frontend developer with a passion for
                    building exceptional digital experiences. With expertise in
                    modern web technologies, I transform ideas into interactive,
                    user-friendly applications that make a difference.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When I'm not coding, you'll find me exploring new design
                    trends, contributing to open-source projects, or mentoring
                    aspiring developers in the community.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4">
                    Technologies I work with:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="hover:scale-105 transition-transform cursor-default"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
