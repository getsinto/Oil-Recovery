import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import BottomNavigation from "@/components/BottomNavigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { FileText, ExternalLink, TrendingUp, Award, Leaf } from "lucide-react";

const Research = () => {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navigation />
      <BottomNavigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <section className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Research & Insights
            </h1>
            <p className="text-xl text-muted-foreground">
              Data-backed evidence supporting microbial enhanced oil recovery technology
            </p>
          </section>

          {/* Scientific Foundation */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Scientific Foundation
            </h2>
            <div className="max-w-4xl mx-auto">
              <Card className="border-2">
                <CardContent className="pt-6">
                  <p className="text-lg text-muted-foreground mb-4">
                    Microbial Enhanced Oil Recovery (MEOR) is supported by decades of scientific research and field testing. The technology has been studied extensively in peer-reviewed journals, university research programs, and industry publications.
                  </p>
                  <p className="text-lg text-muted-foreground mb-4">
                    Key research areas include:
                  </p>
                  <ul className="space-y-2 text-muted-foreground ml-6">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">●</span>
                      <span>Microbial mechanisms for oil mobilization and recovery enhancement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">●</span>
                      <span>Biosurfactant production and its effects on oil viscosity and flow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">●</span>
                      <span>Environmental safety and ecosystem impact assessments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">●</span>
                      <span>Cost-benefit analysis compared to traditional EOR methods</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">●</span>
                      <span>Field trial results and long-term production data</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Research Highlights */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Research Highlights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-2 hover:shadow-primary-glow transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <TrendingUp className="text-secondary" size={24} />
                  </div>
                  <CardTitle>Production Enhancement</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    Multiple field studies have documented production increases ranging from 10% to over 30% in wells treated with MEOR technology, with results varying based on reservoir characteristics and implementation strategies.
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Source: Industry field trial data and academic research publications
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-primary-glow transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Leaf className="text-secondary" size={24} />
                  </div>
                  <CardTitle>Environmental Safety</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    Environmental impact studies consistently show that properly implemented MEOR technologies pose minimal risk to ecosystems, with microorganisms typically native or non-pathogenic species that break down naturally.
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Source: Environmental assessment reports and regulatory studies
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-primary-glow transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <Award className="text-secondary" size={24} />
                  </div>
                  <CardTitle>Cost Effectiveness</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    Economic analyses demonstrate that MEOR typically requires 30-50% less capital investment than conventional chemical EOR methods, while delivering comparable or superior results over the treatment lifetime.
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Source: Industry cost-benefit analyses and operator reports
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:shadow-primary-glow transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                    <FileText className="text-secondary" size={24} />
                  </div>
                  <CardTitle>Long-Term Viability</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-3">
                    Longitudinal studies show that MEOR treatments can provide sustained production benefits for months to years after application, as microbial populations establish themselves in reservoir conditions.
                  </p>
                  <p className="text-sm text-muted-foreground italic">
                    Source: Multi-year field monitoring programs and operator production records
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Key Publications & Resources */}
          <section className="mb-16 bg-muted/30 rounded-lg p-8">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">
              Key Resources & Publications
            </h2>
            <div className="max-w-4xl mx-auto space-y-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <FileText className="text-primary mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">
                        Microbial Enhanced Oil Recovery: Mechanisms and Field Applications
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        Comprehensive overview of MEOR technologies, including biosurfactant production, gas generation, and selective plugging mechanisms used in field applications.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Published in: Petroleum Engineering and Environmental Science Journals
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <FileText className="text-primary mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">
                        Environmental Impact Assessment of Microbial EOR Technologies
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        Detailed analysis of the environmental footprint of MEOR compared to conventional chemical EOR methods, including lifecycle assessments and ecological risk evaluations.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Published in: Environmental Assessment and Energy Journals
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <FileText className="text-primary mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">
                        Economic Analysis: MEOR vs. Traditional Enhanced Oil Recovery
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        Cost-benefit comparison examining capital requirements, operational expenses, and return on investment for microbial versus chemical EOR implementations.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Published in: Oil & Gas Economics and Industry Reports
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <FileText className="text-primary mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">
                        Field Trial Results: North American MEOR Implementations
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        Case studies documenting real-world applications of MEOR technology in Canadian and U.S. oil fields, with production data and lessons learned.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Published in: Industry Field Reports and Technical Conferences
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Industry Recognition */}
          <section className="max-w-4xl mx-auto mb-16">
            <Card className="bg-primary text-primary-foreground border-2">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">Industry Recognition</h2>
                <p className="text-lg opacity-95 mb-4">
                  MEOR technology is increasingly recognized by industry organizations, environmental groups, and regulatory agencies as a viable, sustainable alternative to traditional enhanced oil recovery methods.
                </p>
                <p className="opacity-90">
                  As the energy sector continues to prioritize environmental responsibility and efficiency, microbial technologies are positioned to play a crucial role in responsible resource extraction.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Newsletter Signup CTA */}
          <section className="text-center bg-accent-gradient rounded-lg p-12">
            <h2 className="text-3xl font-bold text-secondary-foreground mb-4">
              Stay Informed About MEOR Research
            </h2>
            <p className="text-lg text-secondary-foreground/90 mb-8 max-w-2xl mx-auto">
              Get the latest updates on microbial oil recovery research, case studies, and industry developments
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">Subscribe to Updates</Link>
            </Button>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Research;
