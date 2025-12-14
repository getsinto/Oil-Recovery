import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-microbes.jpg";
import oilProductionImage from "@/assets/oil-production.jpg";
import { ArrowRight, Leaf, BarChart3, Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Microscopic view of beneficial microorganisms" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-hero-gradient opacity-90"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center text-primary-foreground">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Revolutionizing Oil Recovery with Microbial Innovation
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Environmentally safe, data-backed microbial technology for efficient oil recovery
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="shadow-gold-glow">
                <Link to="/technology">
                  Learn More <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Benefits Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Proven, Effective, Currently In Use
            </h2>
            <p className="text-lg text-muted-foreground">
              Our microbial enhanced oil recovery (MEOR) technology is trusted by clients across North America
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Leaf className="text-secondary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Environmentally Friendly</h3>
                <p className="text-muted-foreground">
                  Natural, non-toxic microorganisms that protect the environment while enhancing production
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <BarChart3 className="text-secondary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Increased Efficiency</h3>
                <p className="text-muted-foreground">
                  Data-backed technology that significantly improves oil recovery rates and reduces costs
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Shield className="text-secondary" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Research-Backed</h3>
                <p className="text-muted-foreground">
                  Scientifically proven technology supported by extensive research and field testing
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About MEOR Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={oilProductionImage} 
                alt="Sustainable oil production with pump jacks" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                What is Microbial Enhanced Oil Recovery?
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                MEOR is a revolutionary biotechnology that uses naturally occurring microorganisms to enhance oil production from existing reservoirs. This sustainable approach reduces the need for chemical interventions while improving extraction efficiency.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our technology helps oil companies increase production, reduce environmental impact, and align with ESG goals—all while maintaining cost-effectiveness.
              </p>
              <Button asChild size="lg">
                <Link to="/technology">
                  Discover Our Technology <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Transform Your Oil Recovery?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join forward-thinking companies using sustainable microbial technology
          </p>
          <Button size="lg" variant="secondary" asChild className="shadow-gold-glow">
            <Link to="/contact">Schedule a Consultation</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
