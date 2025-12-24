import { GraduationCap, MapPin, Calendar } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpeg";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A passionate developer on a journey to create impactful digital experiences
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Image/Visual */}
            <div className="relative">
              <div className="relative z-10">
                <div className="glass rounded-2xl p-4 shadow-card">
                  <div className="aspect-square rounded-xl overflow-hidden">
                    <img 
                      src={profilePhoto} 
                      alt="Varsha Rana" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/5 rounded-xl" />
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
               I’m a passionate <span className="text-foreground font-semibold">Full-Stack Developer</span> focused on building applications that solve real-world problems. 
               With hands-on experience in <span className="text-primary">React.js</span>, <span className="text-primary">Node.js</span>, 
                and <span className="text-primary">MongoDB</span>, I’ve developed projects ranging from blogging platforms to 
               appointment booking systems, always emphasizing clean code, performance, and seamless user experience.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                Combining technical skills with creativity, I thrive at the intersection of functionality and design, 
                turning ideas into intuitive, engaging, and visually appealing digital solutions. My goal is to create 
                impactful web experiences that leave a lasting impression on users.
              </p>

              {/* Info Cards */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Degree</p>
                    <p className="font-semibold">B.Tech CSE</p>
                  </div>
                </div>

                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Graduation</p>
                    <p className="font-semibold">May 2026</p>
                  </div>
                </div>

                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-semibold">India</p>
                  </div>
                </div>

                <div className="glass rounded-xl p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                    <span className="font-bold text-accent">8.02</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">CGPA</p>
                    <p className="font-semibold">Academic Score</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
