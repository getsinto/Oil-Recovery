import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import { Target, Eye, Users, Leaf } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About Microbial Innovations
            </h1>
            <p className="text-xl text-muted-foreground">
              A biotechnology company focused on sustainable energy solutions through innovative microbial technology
            </p>
          </section>

          {/* Mission & Vision */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="text-primary" size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide eco-friendly microbial technologies that enhance oil recovery and protect the environment. We believe in delivering sustainable solutions that benefit both industry and nature.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                  <Eye className="text-secondary" size={24} />
                </div>
                <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be a global leader in natural, data-backed oil recovery solutions. We envision a future where innovation and sustainability work hand in hand to meet energy needs responsibly.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Who We Are */}
          <section className="max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-6">Who We Are</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-4">
                Microbial Innovations is at the forefront of biotechnology innovation in the energy sector. We specialize in developing and deploying microbial enhanced oil recovery (MEOR) technologies that help oil exploration companies maximize their production while minimizing environmental impact.
              </p>
              <p className="text-muted-foreground mb-4">
                Our team combines expertise in microbiology, petroleum engineering, and environmental science to create solutions that are both effective and sustainable. We work closely with Canadian and U.S. oil companies, from small junior explorers to large established producers, providing customized solutions that meet their specific needs.
              </p>
              <p className="text-muted-foreground">
                What sets us apart is our commitment to data-driven results. Every solution we provide is backed by rigorous scientific research and field-tested performance metrics. Our microbial technologies are already in use by clients who trust us to deliver results that improve their bottom line while supporting their ESG goals.
              </p>
            </div>
          </section>

          {/* Values */}
          <section className="bg-muted/30 rounded-lg p-8 mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                  <Leaf className="text-secondary" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
                <p className="text-muted-foreground">
                  Environmental responsibility is at the core of everything we do
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="text-primary" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                <p className="text-muted-foreground">
                  Constantly advancing microbial technology for better results
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <Users className="text-accent-foreground" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">Partnership</h3>
                <p className="text-muted-foreground">
                  Building long-term relationships with our clients and communities
                </p>
              </div>
            </div>
          </section>

          {/* Founder Note */}
          <section className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground rounded-lg p-8">
            <blockquote className="text-xl italic mb-4">
              "We believe innovation and sustainability can go hand in hand. Our mission is to prove that the most effective solutions are often the most natural ones."
            </blockquote>
            <p className="font-semibold">— Microbial Innovations Team</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
