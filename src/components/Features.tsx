import { Card, CardContent } from "@/components/ui/card";
import cameraScanIcon from "@/assets/camera-scan-icon.png";
import diagnosisIcon from "@/assets/diagnosis-icon.png";
import careIcon from "@/assets/care-icon.png";

const features = [
  {
    icon: cameraScanIcon,
    title: "Easy Scanning",
    description: "Simply upload or capture a photo of the affected leaf using your camera",
  },
  {
    icon: diagnosisIcon,
    title: "Instant Diagnosis",
    description: "Get AI-powered disease detection results within seconds with high accuracy",
  },
  {
    icon: careIcon,
    title: "Treatment Recommendations",
    description: "Receive personalized care suggestions and preventive measures for your plants",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to protect your plants from diseases
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-card transition-all duration-300 hover:scale-105 animate-scale-in bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center">
                    <img 
                      src={feature.icon} 
                      alt={feature.title}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-primary">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
