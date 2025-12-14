import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { TrendingUp, DollarSign, Leaf, Award, Target, BarChart3 } from "lucide-react";

const Benefits = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Benefits for Oil Companies
            </h1>
            <p className="text-xl text-muted-foreground">
              Transform your operations with sustainable microbial technology
            </p>
          </section>

          {/* Main Benefits Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <TrendingUp className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">Improved Recovery Efficiency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Increase oil extraction rates by 10-30% or more through natural microbial processes. Our technology helps you extract more value from existing reservoirs without the need for expensive drilling.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Leaf className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">Environmentally Friendly</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Reduce your environmental footprint with non-toxic, natural microorganisms. Unlike chemical methods, MEOR poses no risk to groundwater, soil, or ecosystems, helping you meet environmental regulations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <DollarSign className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">Cost-Effective Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Lower operational costs compared to traditional EOR methods. MEOR requires less equipment, reduces chemical purchases, and decreases disposal expenses while improving production.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Award className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">ESG Alignment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Strengthen your Environmental, Social, and Governance profile with sustainable technology. MEOR demonstrates commitment to responsible resource extraction and environmental stewardship.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <Target className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">Custom Solutions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Tailored approaches for both junior and large oil companies. We analyze your specific reservoir conditions and develop customized microbial treatments for optimal results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:shadow-primary-glow transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <BarChart3 className="text-secondary" size={28} />
                </div>
                <CardTitle className="text-2xl">Data-Driven Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Proven track record with measurable outcomes. We provide detailed monitoring, reporting, and analysis throughout the treatment process to ensure transparency and success.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Government Incentives Section */}
          <section className="bg-accent/10 rounded-lg p-8 mb-16 border-2 border-accent/20">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6 text-center">
                Potential Government Incentives
              </h2>
              <p className="text-lg text-muted-foreground mb-6 text-center">
                MEOR technology may qualify for government grants and incentives for natural-based technologies and environmental innovation:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-background rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Clean Technology Grants</h3>
                  <p className="text-muted-foreground">
                    Federal and provincial programs supporting clean energy innovations and sustainable resource extraction methods
                  </p>
                </div>
                <div className="bg-background rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Environmental Credits</h3>
                  <p className="text-muted-foreground">
                    Potential carbon credits and environmental offset programs for reducing chemical usage and emissions
                  </p>
                </div>
                <div className="bg-background rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Research & Development</h3>
                  <p className="text-muted-foreground">
                    Tax incentives and grants for companies investing in innovative biotechnology solutions
                  </p>
                </div>
                <div className="bg-background rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-3">Sustainable Operations</h3>
                  <p className="text-muted-foreground">
                    Recognition programs and funding opportunities for demonstrating environmental leadership
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* For Different Company Sizes */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Solutions for Every Scale
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Junior Oil Companies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    <strong>Cost-efficient entry:</strong> Lower upfront investment compared to traditional EOR methods
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Maximize limited budgets:</strong> Get more production from existing wells without major capital expenditure
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Competitive advantage:</strong> Differentiate your operations with cutting-edge sustainable technology
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Flexible implementation:</strong> Scalable solutions that grow with your operations
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Large Oil Producers</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    <strong>Portfolio optimization:</strong> Enhance production across multiple mature fields
                  </p>
                  <p className="text-muted-foreground">
                    <strong>ESG reporting:</strong> Strengthen sustainability metrics and corporate responsibility commitments
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Operational efficiency:</strong> Reduce overall chemical usage and associated handling costs
                  </p>
                  <p className="text-muted-foreground">
                    <strong>Regulatory compliance:</strong> Stay ahead of environmental regulations with proven green technology
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-hero-gradient rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-6">
              Ready to Enhance Your Oil Recovery?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Discover how our MEOR technology can benefit your specific operations
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="shadow-gold-glow">
                <Link to="/contact">Schedule Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="bg-primary-foreground/10 hover:bg-primary-foreground/20 border-primary-foreground text-primary-foreground">
                <Link to="/technology">Learn More About MEOR</Link>
              </Button>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Benefits;
