const skills = {
  languages: [
    { name: "JavaScript", level: 90 },
    { name: "Java", level: 85 },
    { name: "SQL", level: 85 },
    { name: "HTML/CSS", level: 95 },
  ],
  frameworks: [
    { name: "React.js", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 },
  ],
  databases: [
    { name: "MongoDB", level: 85 },
    { name: "MS SQL Server", level: 80 },
  ],
  tools: ["Git", "GitHub", "VS Code", "IntelliJ IDEA"],
};

const SkillBar = ({ name, level }: { name: string; level: number }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <span className="font-medium">{name}</span>
      <span className="text-sm text-muted-foreground">{level}%</span>
    </div>
    <div className="h-2 bg-secondary rounded-full overflow-hidden">
      <div
        className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out"
        style={{ width: `${level}%` }}
      />
    </div>
  </div>
);

export const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-gradient-hero relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Languages */}
            <div className="glass rounded-2xl p-8 shadow-card">
              <h3 className="font-heading text-xl font-bold mb-6 text-primary">
                Programming Languages
              </h3>
              <div className="space-y-6">
                {skills.languages.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>

            {/* Frameworks */}
            <div className="glass rounded-2xl p-8 shadow-card">
              <h3 className="font-heading text-xl font-bold mb-6 text-primary">
                Frameworks & Libraries
              </h3>
              <div className="space-y-6">
                {skills.frameworks.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>

            {/* Databases */}
            <div className="glass rounded-2xl p-8 shadow-card">
              <h3 className="font-heading text-xl font-bold mb-6 text-primary">
                Databases
              </h3>
              <div className="space-y-6">
                {skills.databases.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="glass rounded-2xl p-8 shadow-card">
              <h3 className="font-heading text-xl font-bold mb-6 text-primary">
                Tools & Technologies
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 bg-secondary rounded-lg text-sm font-medium hover:bg-primary/20 hover:text-primary transition-colors duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <h4 className="font-medium mb-4 text-muted-foreground">Soft Skills</h4>
                <div className="flex flex-wrap gap-3">
                  {["Team Work", "Project Management", "Adaptability","Active Listener", "Critical Thinking", "Problem Solving"].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
