import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, Award } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "B. Tech in Software Engineering",
      institution: "Landmark Metropolitan University",
      location: "Buea",
      period: "2024 - 2025",
      status: "In Progress",
      description: "Advanced studies in software engineering principles, system design, and modern development practices."
    },
    {
      degree: "HND in Full-Stack Development",
      institution: "College Of Technology University Of Buea",
      location: "Buea",
      period: "2023 - 2024",
      status: "Completed",
      description: "Comprehensive program covering both frontend and backend development technologies and methodologies."
    },
    {
      degree: "Baccalaureate-D",
      institution: "GBHS Kena",
      location: "Bafoussam",
      period: "2021 - 2022",
      status: "Completed",
      description: "Science-focused secondary education with strong foundation in mathematics and technical subjects."
    }
  ];

  const project = {
    title: "AI-Assisted Consultation Chatbot of Physiotherapy",
    institution: "Landmark Metropolitan University, Buea",
    period: "2024-2025",
    description: "Mobile application with a medical assistance chatbot integrated artificial intelligence to provide health-related consultations. Developed with a focus on user interaction and mobile responsiveness.",
    technologies: ["React Native", "AI/ML", "Mobile Development", "Healthcare Tech"]
  };

  const languages = [
    { language: "Français", level: "Native", proficiency: 100 },
    { language: "English", level: "Professional", proficiency: 90 }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 mb-4">
              Academic Background
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Education & <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Continuous learning and academic excellence in software engineering and technology
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Education Column */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="text-2xl font-bold text-navy-elegant mb-6">Academic Qualifications</h3>
              
              {education.map((edu, index) => (
                <Card 
                  key={index} 
                  className="p-6 gradient-card shadow-card hover:shadow-elegant transition-smooth border-white/20 group"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 gradient-hero rounded-lg flex items-center justify-center group-hover:shadow-glow transition-smooth">
                            <GraduationCap className="w-5 h-5 text-white" />
                          </div>
                          <Badge 
                            variant={edu.status === 'Completed' ? 'default' : 'secondary'} 
                            className={edu.status === 'Completed' ? 'gradient-hero text-white' : 'bg-accent/10 text-accent'}
                          >
                            {edu.status}
                          </Badge>
                        </div>
                        
                        <h4 className="text-lg font-bold text-navy-elegant group-hover:text-primary transition-smooth">
                          {edu.degree}
                        </h4>
                        <p className="text-primary font-medium">{edu.institution}</p>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {edu.period}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  </div>
                </Card>
              ))}

              {/* Featured Project */}
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-navy-elegant mb-6">Featured Project</h3>
                <Card className="p-6 gradient-card shadow-card border-white/20">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 gradient-hero rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-white" />
                      </div>
                      <Badge variant="outline" className="text-accent border-accent/30 bg-accent/5">
                        Capstone Project
                      </Badge>
                    </div>
                    
                    <h4 className="text-lg font-bold text-navy-elegant">{project.title}</h4>
                    <p className="text-primary font-medium">{project.institution}</p>
                    <p className="text-sm text-muted-foreground">{project.period}</p>
                    
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tech, idx) => (
                        <Badge 
                          key={idx} 
                          variant="outline" 
                          className="text-xs border-primary/20 text-primary bg-primary/5"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Languages Sidebar */}
            <div className="lg:col-span-1">
              <h3 className="text-2xl font-bold text-navy-elegant mb-6">Languages</h3>
              <Card className="p-6 gradient-card shadow-card border-white/20">
                <div className="space-y-6">
                  {languages.map((lang, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h4 className="font-semibold text-navy-elegant">{lang.language}</h4>
                        <Badge variant="outline" className="text-xs text-primary border-primary/30">
                          {lang.level}
                        </Badge>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="h-2 gradient-hero rounded-full transition-smooth" 
                          style={{ width: `${lang.proficiency}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;