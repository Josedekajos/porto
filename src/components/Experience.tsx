import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, MapPin, Building } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Web Developer/Designer",
      company: "Velpfi",
      location: "Buea",
      period: "2024-2025",
      type: "Full-time",
      description: "Gained foundational experience in web development through the creation of static websites and the management of dynamic data using MySQL and SQL. Collaborated on group project with developers contributing to optimizing the hospital's information systems.",
      highlights: ["Static Website Development", "MySQL Database Management", "Team Collaboration", "Healthcare IT Systems"]
    },
    {
      title: "IT Specialist",
      company: "Agent General Ymele Sarl",
      location: "Mbouda",
      period: "2022-2024",
      type: "Full-time",
      description: "Successfully completed an internship at Agent General Ymele Sarl, gaining hands-on experience in IT and software development within a professional environment and later on employed as an IT Specialist at AGY Sarl.",
      highlights: ["IT Support", "Software Development", "Professional Environment", "Technical Solutions"]
    },
    {
      title: "Junior Developer Intern",
      company: "UIT",
      location: "Douala",
      period: "2022-2023",
      type: "Internship",
      description: "Developed web applications and websites for diverse clients, leveraging front-end technologies such as HTML, CSS, JavaScript and Tailwind. Collaborated closely with supervisors and clients to gather requirements and delivered tailored solutions aligned with project specifications.",
      highlights: ["Client Projects", "Frontend Development", "Requirements Gathering", "Tailored Solutions"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 mb-4">
              Professional Journey
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Professional <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Building expertise through diverse roles in web development, IT support, and software engineering
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index} 
                className="p-8 gradient-card shadow-card hover:shadow-elegant transition-smooth border-white/20 group"
              >
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Company & Role Info */}
                  <div className="lg:col-span-1 space-y-4">
                    <div className="space-y-2">
                      <Badge 
                        variant={exp.type === 'Full-time' ? 'default' : 'secondary'} 
                        className={exp.type === 'Full-time' ? 'gradient-hero text-white' : 'bg-primary/10 text-primary'}
                      >
                        {exp.type}
                      </Badge>
                      <h3 className="text-xl font-bold text-navy-elegant group-hover:text-primary transition-smooth">
                        {exp.title}
                      </h3>
                    </div>
                    
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-primary" />
                        {exp.company}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {exp.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 text-primary" />
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Description & Highlights */}
                  <div className="lg:col-span-2 space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="font-semibold text-navy-elegant">Key Highlights:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((highlight, idx) => (
                          <Badge 
                            key={idx} 
                            variant="outline" 
                            className="text-xs border-primary/20 text-primary bg-primary/5"
                          >
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;