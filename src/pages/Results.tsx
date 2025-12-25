import { useLocation, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, AlertCircle, Leaf } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Results = () => {
  const location = useLocation();
  const { image } = location.state || {};

  // Mock results (will be replaced with real AI detection)
  const mockResults = {
    isHealthy: Math.random() > 0.5,
    diseaseName: "Leaf Spot Disease",
    confidence: 92,
    description:
      "Leaf spot is a common fungal disease that appears as dark spots on plant leaves. It thrives in warm, humid conditions.",
    treatment: [
      "Remove affected leaves to prevent spread",
      "Apply fungicide spray every 7-10 days",
      "Ensure proper air circulation around plants",
      "Water at the base of plants, avoid wetting leaves",
    ],
    prevention: [
      "Space plants properly for good air flow",
      "Avoid overhead watering",
      "Remove plant debris regularly",
      "Apply preventive fungicide during humid seasons",
    ],
  };

  if (!image) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl text-muted-foreground mb-4">No image to analyze</p>
            <Link to="/scan">
              <Button variant="hero">Go to Scan Page</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link to="/scan" className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Scan
            </Link>

            <div className="mb-8 animate-fade-in">
              <h1 className="text-4xl font-bold text-primary mb-2">Analysis Results</h1>
              <p className="text-muted-foreground">AI-powered disease detection completed</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Image Card */}
              <Card className="shadow-card animate-scale-in">
                <CardContent className="pt-6">
                  <img
                    src={image}
                    alt="Analyzed plant"
                    className="w-full h-auto rounded-lg"
                  />
                </CardContent>
              </Card>

              {/* Results Card */}
              <Card className="shadow-card animate-scale-in" style={{ animationDelay: "100ms" }}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {mockResults.isHealthy ? (
                      <>
                        <CheckCircle className="h-6 w-6 text-accent" />
                        Plant Status
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-6 w-6 text-destructive" />
                        Disease Detected
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {mockResults.isHealthy ? (
                    <div className="text-center py-8">
                      <Leaf className="h-16 w-16 text-accent mx-auto mb-4" />
                      <h3 className="text-2xl font-semibold text-primary mb-2">Healthy Plant!</h3>
                      <p className="text-muted-foreground">
                        Your plant appears to be in good health. Keep up the great care!
                      </p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          {mockResults.diseaseName}
                        </h3>
                        <Badge variant="outline" className="mb-4">
                          {mockResults.confidence}% Confidence
                        </Badge>
                        <p className="text-muted-foreground">{mockResults.description}</p>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {!mockResults.isHealthy && (
              <div className="mt-6 space-y-6">
                {/* Treatment Card */}
                <Card className="shadow-card animate-scale-in" style={{ animationDelay: "200ms" }}>
                  <CardHeader>
                    <CardTitle className="text-primary">Treatment Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {mockResults.treatment.map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-semibold">
                            {index + 1}
                          </span>
                          <span className="text-foreground">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Prevention Card */}
                <Card className="shadow-card animate-scale-in" style={{ animationDelay: "300ms" }}>
                  <CardHeader>
                    <CardTitle className="text-primary">Prevention Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {mockResults.prevention.map((tip, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="flex-shrink-0 h-5 w-5 text-accent mt-0.5" />
                          <span className="text-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}

            <div className="mt-8 text-center">
              <Link to="/scan">
                <Button variant="hero" size="lg">
                  Scan Another Plant
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Results;
