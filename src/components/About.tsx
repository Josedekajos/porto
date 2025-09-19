import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Smartphone, Database, Brain } from "lucide-react";

const About = () => {
  const expertiseAreas = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Expert in modern web technologies including React, Next.js, Node.js, and Python"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Building responsive mobile applications with React Native and cross-platform solutions"
    },
    {
      icon: Database,
      title: "Database Design",
      description: "Proficient in MongoDB, MySQL, and SQL database architecture and optimization"
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Developing AI-driven applications including medical consultation chatbots"
    }
  ];

  const skills = [
    "JavaScript", "Python", "React.js", "Next.js", "Node.js", "React Native",
    "HTML/CSS", "Tailwind CSS", "MongoDB", "MySQL", "Figma", "Git"
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 mb-4">
              About Me
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Passionate About <span className="text-gradient">Technology</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Software engineer with expertise in full-stack development, mobile apps, and AI. 
              I hold a License in Software Engineering and a HND in Full-Stack Development from 
              prestigious institutions in Cameroon.
            </p>
          </div>

          {/* Expertise Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {expertiseAreas.map((area, index) => (
              <Card 
                key={index} 
                className="p-6 gradient-card shadow-card hover:shadow-elegant transition-smooth group cursor-pointer border-white/20"
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto gradient-hero rounded-2xl flex items-center justify-center group-hover:shadow-glow transition-smooth">
                    <area.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-elegant">{area.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{area.description}</p>
                </div>
              </Card>
            ))}
          </div>

          {/* Skills Section */}
          <Card className="p-8 gradient-card shadow-card border-white/20">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-navy-elegant mb-4">Technical Skills</h3>
              <p className="text-muted-foreground">Technologies and tools I work with</p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-smooth cursor-default"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;