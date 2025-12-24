import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import projectInventory from "@/assets/project-inventory.jpeg";
import projectAppointment from "@/assets/project-appointment.jpeg";
import projectBlogging from "@/assets/project-blogging.jpeg";

const projects = [
  {
    title: "Blogging Platform",
    description:
      "Developed a blogging platform with JWT authentication, role-based access, and search functionality, improving security and usability. Designed scalable RESTful APIs and optimized database queries for 20% faster content retrieval.",
    tech: ["Node.js", "Express.js", "MongoDB", "JavaScript"],
    image: projectBlogging,
  },
  {
    title: "Online Appointment Booking System",
    description:
      "Designed a full-stack system with React.js frontend and SQL backend, enabling real-time slot updates and automated email notifications, reducing booking errors and handling 100+ daily users.",
    tech: ["React.js", "Node.js", "Express.js", "SQL"],
    image: projectAppointment,
  },
  {
    title: "Inventory Management System",
    description:
      "Created a responsive web application with CRUD operations and SQL integration, ensuring secure inventory record management and reducing manual stock handling by 50%.",
    tech: ["HTML", "CSS", "JavaScript", "SQL"],
    image: projectInventory,
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A selection of projects that showcase my skills and passion for development
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="glass rounded-2xl overflow-hidden shadow-card group hover:shadow-glow transition-all duration-500"
              >
                <div className="grid lg:grid-cols-5 gap-6">
                  {/* Project Visual */}
                  <div className="lg:col-span-2 relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover min-h-[250px]"
                    />
                  </div>

                  {/* Project Content */}
                  <div className="lg:col-span-3 p-8 flex flex-col justify-center">
                    <h3 className="font-heading text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-secondary rounded-full text-sm font-medium text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Github className="w-4 h-4" />
                        Code
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2">
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Projects */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="gap-2">
              View All Projects
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
