import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import technologyImage from "@/assets/technology-process.jpg";
import { Link } from "react-router-dom";
import { ArrowRight, Droplet, TrendingUp, DollarSign, Leaf } from "lucide-react";

const Technology = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our MEOR Technology
            </h1>
            <p className="text-xl text-muted-foreground">
              Harnessing the power of nature to revolutionize oil recovery
            </p>
          </section>

          {/* What is MEOR */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">
                What is Microbial Enhanced Oil Recovery?
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Microbial Enhanced Oil Recovery (MEOR) is an innovative biotechnology that uses naturally occurring microorganisms to improve oil extraction from underground reservoirs. These beneficial microbes work at the microscopic level to mobilize trapped oil and increase production efficiency.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Unlike traditional chemical methods, MEOR is a natural, sustainable approach that reduces environmental impact while improving recovery rates. The microorganisms produce biosurfactants, gases, and organic acids that help free oil from rock formations and improve its flow to production wells.
              </p>
              <p className="text-lg text-muted-foreground">
                Our proprietary microbial strains have been carefully selected and optimized for maximum effectiveness in diverse reservoir conditions.
              </p>
            </div>
            <div>
              <img 
                src={technologyImage} 
                alt="Visualization of microorganisms interacting with oil in reservoir" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </section>

          {/* How It Works */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <CardTitle>Injection</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Specially selected microorganisms are introduced into the oil reservoir through existing wells
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <CardTitle>Activation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Microbes colonize the reservoir and begin producing beneficial compounds that mobilize trapped oil
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <CardTitle>Enhancement</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Biosurfactants reduce oil viscosity and surface tension, improving flow through rock formations
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <span className="text-2xl font-bold text-primary">4</span>
                  </div>
                  <CardTitle>Production</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Increased oil recovery through existing production wells with improved efficiency and output
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Key Advantages */}
          <section className="bg-muted/30 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Key Advantages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Cost-Effective</h3>
                  <p className="text-muted-foreground">
                    Lower operational costs compared to traditional chemical EOR methods, with long-lasting results
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Leaf className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Non-Toxic</h3>
                  <p className="text-muted-foreground">
                    Environmentally safe natural microorganisms that pose no risk to soil, water, or ecosystems
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Increased Recovery</h3>
                  <p className="text-muted-foreground">
                    Proven to increase oil extraction rates by 10-30% or more depending on reservoir conditions
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Droplet className="text-secondary" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Reduced Chemical Dependency</h3>
                  <p className="text-muted-foreground">
                    Minimizes the need for harsh chemicals, reducing environmental footprint and disposal costs
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Scientific Backing */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-6">Research-Backed Technology</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Our MEOR technology is supported by extensive scientific research and field testing. Studies published in peer-reviewed journals and documented in industry reports demonstrate the effectiveness and safety of microbial enhanced oil recovery methods.
            </p>
            <Card className="bg-primary/5 border-2 border-primary/20">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4">
                  "Microbial enhanced oil recovery represents one of the most promising sustainable technologies for improving oil production efficiency while minimizing environmental impact."
                </p>
                <p className="text-sm font-semibold">
                  — Research findings from peer-reviewed energy and environmental journals
                </p>
              </CardContent>
            </Card>
          </section>

          {/* CTA */}
          <section className="text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              See How MEOR Can Work for You
            </h2>
            <Button size="lg" asChild>
              <Link to="/contact">
                Request a Consultation <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Technology;
