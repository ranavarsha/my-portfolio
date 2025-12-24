import { Building2, Calendar, Award } from "lucide-react";

const experiences = [
  {
    title: "Node.js Developer",
    type: "Internship",
    company: "Celebal Technologies",
    period: "May 2025 – July 2025",
    description:
      "Optimized backend APIs, reducing response time by 30%; contributed to CI/CD pipeline setup, enabling faster deployments.",
    current: true,
  },
  {
    title: "Web Developer",
    type: "Internship",
    company: "Infowiz Software Solution",
    period: "May 2024 – June 2024",
    description:
      "Built and deployed 2+ web applications, implemented form validation reducing user errors by 15%, and delivered features on time within Agile sprints.",
    current: false,
  },
];

const certifications = [
  {
    title: "MongoDB (NoSQL Databases)",
    issuer: "MongoDB University",
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco",
  },
  {
    title: "Full-Stack Development",
    issuer: "Infosys",
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 bg-gradient-hero relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Experience & <span className="text-gradient">Certifications</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              My professional journey and credentials
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Experience Timeline */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                Work Experience
              </h3>

              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />

                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-20 pb-8 last:pb-0">
                    {/* Timeline Dot */}
                    <div
                      className={`absolute left-6 top-2 w-5 h-5 rounded-full border-4 ${
                        exp.current
                          ? "bg-primary border-primary/30"
                          : "bg-secondary border-border"
                      }`}
                    />

                    <div className="glass rounded-xl p-6 shadow-card hover:shadow-glow transition-all duration-300">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-heading text-lg font-bold">{exp.title}</h4>
                        <span className="px-2 py-0.5 bg-primary/20 text-primary rounded text-xs font-medium">
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-muted-foreground">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-heading text-xl font-bold mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Certifications
              </h3>

              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="glass rounded-xl p-5 shadow-card hover:shadow-glow transition-all duration-300 group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0">
                        <Award className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold group-hover:text-primary transition-colors">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
