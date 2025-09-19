import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, MapPin, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-elegant"></div>
      
      {/* Floating elements for visual appeal */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10 container mx-auto px-6 py-20">
        <Card className="max-w-5xl mx-auto gradient-card shadow-elegant backdrop-blur-sm border-white/20">
          <div className="p-12 grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute -inset-4 gradient-hero rounded-full blur-2xl opacity-30 animate-pulse"></div>
                <img
                  src={profilePhoto}
                  alt="Lauren Shelcy"
                  className="relative w-80 h-80 rounded-full object-cover shadow-glow border-4 border-white/30 transition-smooth hover:scale-105"
                />
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-4">
                <Badge variant="outline" className="text-primary border-primary/30 bg-primary/5">
                  Software Engineer
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-gradient">Lauren</span>
                  <br />
                  <span className="text-navy-elegant">Shelcy</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Full-stack developer specializing in modern web technologies, mobile applications, 
                  and AI-driven solutions. Passionate about creating innovative digital experiences.
                </p>
              </div>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Buea, Cameroon
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  shellauren338@gmail.com
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Button size="lg" className="gradient-hero shadow-elegant hover:shadow-glow transition-smooth text-white font-semibold">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </Button>
                <Button variant="outline" size="lg" className="border-primary/30 hover:bg-primary/10 transition-smooth">
                  <Github className="w-5 h-5 mr-2" />
                  View Projects
                </Button>
                <Button variant="outline" size="lg" className="border-primary/30 hover:bg-primary/10 transition-smooth">
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Hero;