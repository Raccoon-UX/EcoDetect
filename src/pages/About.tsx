import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                About EcoDetect
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Empowering farmers and gardeners with AI-powered plant health solutions
              </p>
            </div>

            <Card className="shadow-card mb-12 animate-scale-in">
              <CardContent className="pt-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Our Mission</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  EcoDetect is dedicated to making plant disease detection accessible to everyone.
                  Using cutting-edge artificial intelligence, we help farmers, gardeners, and plant
                  enthusiasts identify and treat plant diseases early, preventing crop loss and
                  promoting sustainable agriculture.
                </p>
                <p className="text-foreground leading-relaxed">
                  Our vision is a world where every plant lover has the tools they need to maintain
                  healthy, thriving plants—whether in a small home garden or a large-scale farm.
                </p>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="shadow-card animate-scale-in" style={{ animationDelay: "100ms" }}>
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                    <Target className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Accuracy</h3>
                  <p className="text-muted-foreground">
                    Our AI model is trained on thousands of plant disease images for precise
                    detection
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-card animate-scale-in" style={{ animationDelay: "200ms" }}>
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Speed</h3>
                  <p className="text-muted-foreground">
                    Get instant results within seconds—no waiting, no delays
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-card animate-scale-in" style={{ animationDelay: "300ms" }}>
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto">
                    <Users className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary">Accessibility</h3>
                  <p className="text-muted-foreground">
                    Free to use for everyone, anytime, anywhere with an internet connection
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-card animate-scale-in" style={{ animationDelay: "400ms" }}>
              <CardContent className="pt-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">How It Works</h2>
                <div className="space-y-4 text-foreground">
                  <p>
                    <strong className="text-primary">1. Image Upload:</strong> You upload or
                    capture a photo of the affected plant leaf.
                  </p>
                  <p>
                    <strong className="text-primary">2. AI Analysis:</strong> Our advanced machine
                    learning model analyzes the image, identifying patterns and symptoms of various
                    plant diseases.
                  </p>
                  <p>
                    <strong className="text-primary">3. Results & Recommendations:</strong> Within
                    seconds, you receive a diagnosis along with treatment and prevention tips
                    tailored to the detected disease.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
