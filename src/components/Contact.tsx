import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Github, Phone, MapPin, ExternalLink } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "shellauren338@gmail.com",
      href: "mailto:shellauren338@gmail.com",
      primary: true
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+237-655-570-921",
      href: "tel:+237655570921"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/Shelcylauren",
      href: "https://github.com/Shelcylauren"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Buea, Cameroon",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5 mb-4">
              Get In Touch
            </Badge>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to collaborate on exciting projects or discuss opportunities in software development
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <Card 
                key={index} 
                className={`p-6 gradient-card shadow-card hover:shadow-elegant transition-smooth border-white/20 group ${
                  contact.href ? 'cursor-pointer' : ''
                }`}
                onClick={() => contact.href && window.open(contact.href, '_blank')}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:shadow-glow transition-smooth ${
                    contact.primary ? 'gradient-hero' : 'bg-primary/10'
                  }`}>
                    <contact.icon className={`w-6 h-6 ${contact.primary ? 'text-white' : 'text-primary'}`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-navy-elegant group-hover:text-primary transition-smooth">
                      {contact.label}
                    </h3>
                    <p className="text-muted-foreground text-sm">{contact.value}</p>
                  </div>
                  
                  {contact.href && (
                    <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-smooth" />
                  )}
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <Card className="p-8 gradient-card shadow-elegant border-white/20 text-center">
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-navy-elegant">Ready to Start a Project?</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  I'm currently available for freelance work and full-time opportunities. 
                  Whether you need a web application, mobile app, or AI-driven solution, 
                  let's discuss how we can bring your ideas to life.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="gradient-hero shadow-elegant hover:shadow-glow transition-smooth text-white font-semibold"
                  onClick={() => window.open('mailto:shellauren338@gmail.com', '_blank')}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-primary/30 hover:bg-primary/10 transition-smooth"
                  onClick={() => window.open('https://github.com/Shelcylauren', '_blank')}
                >
                  <Github className="w-5 h-5 mr-2" />
                  View GitHub
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;