import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import agricultureImage from "@/assets/agriculture.jpg";
import { Link } from "react-router-dom";
import { Sprout, Droplet, TrendingUp, Leaf } from "lucide-react";

const Agriculture = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Agriculture Solutions
            </h1>
            <p className="text-xl text-muted-foreground">
              Sustainable soil and crop enhancement through microbial technology
            </p>
          </section>

          {/* Main Content */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={agricultureImage} 
                alt="Healthy agricultural crops with sustainable soil management" 
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6">
                Expanding into Agricultural Innovation
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                Building on our success in microbial technology for oil recovery, we're developing innovative solutions for sustainable agriculture. Our research focuses on beneficial microorganisms that enhance soil health, improve nutrient availability, and support robust crop growth.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Just as our MEOR technology helps oil companies extract resources more efficiently and sustainably, our agricultural products aim to help farmers maximize yields while protecting and enriching their soil for future generations.
              </p>
            </div>
          </section>

          {/* Future Benefits */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Future Agricultural Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Sprout className="text-secondary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Soil Enhancement</h3>
                  <p className="text-muted-foreground">
                    Beneficial microorganisms that improve soil structure, increase organic matter, and enhance nutrient cycling for healthier, more productive soils
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <TrendingUp className="text-secondary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Crop Productivity</h3>
                  <p className="text-muted-foreground">
                    Microbial solutions that promote plant growth, improve nutrient uptake, and enhance crop resilience against environmental stressors
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Droplet className="text-secondary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Water Efficiency</h3>
                  <p className="text-muted-foreground">
                    Technologies to improve soil water retention and reduce irrigation needs while maintaining optimal crop hydration
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Leaf className="text-secondary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Reduced Chemical Use</h3>
                  <p className="text-muted-foreground">
                    Natural alternatives that decrease dependency on synthetic fertilizers and chemicals, lowering costs and environmental impact
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Sustainability Focus */}
          <section className="bg-accent-gradient rounded-lg p-8 mb-16 text-secondary-foreground">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">
                Sustainable Agriculture for the Future
              </h2>
              <p className="text-lg mb-6 opacity-95">
                Our agricultural division is committed to developing products that support regenerative farming practices. By harnessing the power of beneficial microorganisms, we aim to help farmers:
              </p>
              <ul className="text-left max-w-2xl mx-auto space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Build and maintain healthy, living soils</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Reduce reliance on synthetic inputs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Improve long-term soil fertility and productivity</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Increase farm profitability through efficiency</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">✓</span>
                  <span>Contribute to environmental conservation</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Development Stage Notice */}
          <section className="max-w-3xl mx-auto text-center bg-muted/30 rounded-lg p-8 mb-16">
            <h2 className="text-2xl font-bold text-primary mb-4">
              Innovation in Progress
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Our agricultural products are currently in development and testing phases. We're applying the same rigorous scientific approach that made our MEOR technology successful to create effective, reliable solutions for farmers.
            </p>
            <p className="text-muted-foreground">
              Interested in learning more or participating in field trials? Contact us to stay informed about our agricultural division's progress.
            </p>
          </section>

          {/* CTA */}
          <section className="text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">
              Stay Updated on Our Agricultural Solutions
            </h2>
            <Button size="lg" asChild>
              <Link to="/contact">Contact Us for More Information</Link>
            </Button>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Agriculture;
