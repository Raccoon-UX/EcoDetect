import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Scan, ArrowRight } from "lucide-react";
import heroPlant from "@/assets/hero-plant.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroPlant} 
          alt="Healthy plant leaves" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4">
            <span className="text-sm font-medium text-primary">AI-Powered Plant Health Detection</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary leading-tight">
            Protect Your Plants with
            <span className="block text-accent mt-2">Smart Detection</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Upload a leaf image and get instant AI diagnosis with personalized treatment recommendations
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link to="/scan">
              <Button variant="hero" size="lg" className="gap-2 text-lg h-14 px-8">
                <Scan className="h-5 w-5" />
                Start Scanning
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="text-lg h-14 px-8">
                Learn More
              </Button>
            </Link>
          </div>
          
          <div className="pt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Instant Results</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Free to Use</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
