"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useTranslation } from "@/hooks/use-translation"
import {
  ArrowRight,
  Leaf,
  Brain,
  Recycle,
  Shield,
  Stethoscope,
  Link,
  CheckCircle,
  Star,
  Zap,
  TrendingUp,
  Users,
  Award,
} from "lucide-react"

export default function ProductsPage() {
  const { t, currentLanguage, changeLanguage } = useTranslation()

  const products = [
    {
      id: "crop-rotation",
      icon: Recycle,
      title: "Crop Rotation Tool",
      description: "Smart Crop Management: Optimize yields effortlessly with AI-powered rotation planning.",
      features: [
        "AI-powered soil analysis and health monitoring",
        "Seasonal crop recommendations based on climate data",
        "Yield prediction with 95% accuracy",
        "Nutrient optimization planning",
        "Water usage efficiency tracking",
        "Market price integration for profit maximization",
      ],
      benefits: [
        "Increase crop yields by up to 45%",
        "Reduce soil degradation by 60%",
        "Optimize water usage by 30%",
        "Maximize profit margins through strategic planning",
      ],
      pricing: "₹299/month",
      image: "/crop-rotation-dashboard.png",
    },
    {
      id: "waste-converter",
      icon: Leaf,
      title: "Waste to Wealth Converter",
      description: "Transform waste into resources with innovative conversion strategies and market linkages.",
      features: [
        "Organic waste processing optimization",
        "Compost quality analysis and improvement",
        "Revenue stream identification and planning",
        "Market linkage for waste products",
        "Biogas potential calculation",
        "Carbon credit opportunity assessment",
      ],
      benefits: [
        "Generate additional income of ₹20,000-50,000 per season",
        "Reduce waste disposal costs by 80%",
        "Create sustainable farming practices",
        "Access to premium organic markets",
      ],
      pricing: "₹199/month",
      image: "/waste-converter-process.png",
    },
    {
      id: "pest-predictor",
      icon: Shield,
      title: "Pest Predictor & Fertilizer Recommendation",
      description: "Pest Control Solutions: Protect your harvest with precision using organic-first methods.",
      features: [
        "Early pest detection using satellite imagery",
        "Disease identification through image recognition",
        "Organic treatment recommendations",
        "Custom fertilizer formulation suggestions",
        "Weather-based risk assessment",
        "Integrated pest management planning",
      ],
      benefits: [
        "Prevent crop losses up to 70%",
        "Reduce pesticide usage by 50%",
        "Early warning system saves time and money",
        "Organic-first approach ensures food safety",
      ],
      pricing: "₹399/month",
      image: "/pest-detection-ai.png",
    },
    {
      id: "vet-helper",
      icon: Stethoscope,
      title: "Vet Helper Tool",
      description: "Comprehensive livestock health management with AI-powered diagnostics and care plans.",
      features: [
        "AI-powered health monitoring and diagnostics",
        "Disease prevention protocols",
        "Treatment recommendations and dosage calculations",
        "Vaccination scheduling and reminders",
        "Breeding optimization planning",
        "Feed optimization for better health",
      ],
      benefits: [
        "Reduce livestock mortality by 40%",
        "Increase milk/meat production by 25%",
        "Lower veterinary costs through prevention",
        "Improve overall herd health management",
      ],
      pricing: "₹249/month",
      image: "/livestock-health-monitoring.png",
    },
    {
      id: "blockchain",
      icon: Link,
      title: "Blockchain Tool",
      description: "Blockchain Tools: Ensure transparency and trust in your agricultural supply chain.",
      features: [
        "Supply chain transparency and traceability",
        "Quality certification and verification",
        "Direct market access and B2B connections",
        "Smart contracts for fair pricing",
        "Product authenticity verification",
        "Export documentation and compliance",
      ],
      benefits: [
        "Access premium markets with verified quality",
        "Eliminate middlemen and increase profits by 30%",
        "Build consumer trust and brand value",
        "Streamline export processes",
      ],
      pricing: "₹499/month",
      image: "/blockchain-supply-chain.png",
    },
    {
      id: "ai-hub",
      icon: Brain,
      title: "AI Integration Hub",
      description: "Centralized AI platform connecting all tools for seamless farm management and insights.",
      features: [
        "Unified dashboard for all farming operations",
        "Predictive analytics and forecasting",
        "Multi-language support (12 Indian languages)",
        "Mobile and web application access",
        "Real-time notifications and alerts",
        "Data visualization and reporting",
      ],
      benefits: [
        "Complete farm management in one platform",
        "Data-driven decision making",
        "Accessible in your preferred language",
        "24/7 monitoring and support",
      ],
      pricing: "₹599/month",
      image: "/ai-dashboard-unified.png",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header currentLanguage={currentLanguage} onLanguageChange={changeLanguage} />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-200 text-sm px-4 py-2">
            Complete AI-Powered Agricultural Suite
          </Badge>

          <h1 className="font-heading font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
            Revolutionary <span className="text-green-600">AI Tools</span> for Modern Indian Farming
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover our comprehensive suite of AI-powered agricultural tools designed specifically for Indian farmers.
            From crop management to livestock care, we've got every aspect of your farm covered.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">50,000+</div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">45%</div>
              <div className="text-gray-600">Average Yield Increase</div>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <Card
                key={product.id}
                className="group hover:shadow-2xl transition-all duration-300 border-2 hover:border-green-200 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {product.pricing}
                  </div>
                </div>

                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                      <product.icon className="w-7 h-7 text-green-600 group-hover:text-white" />
                    </div>
                    <div>
                      <CardTitle className="font-heading text-2xl mb-2">{product.title}</CardTitle>
                      <Badge variant="secondary" className="bg-green-50 text-green-700">
                        AI-Powered
                      </Badge>
                    </div>
                  </div>
                  <CardDescription className="text-base leading-relaxed">{product.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4 text-green-600" />
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {product.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-green-600" />
                      Key Benefits
                    </h4>
                    <ul className="space-y-2">
                      {product.benefits.slice(0, 2).map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                          <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button className="bg-green-600 hover:bg-green-700 text-white flex-1">Start Free Trial</Button>
                    <Button
                      variant="outline"
                      className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                    >
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Product Information */}
      <section className="py-20 px-4 bg-green-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Detailed Product Information
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore comprehensive details about each product and how they can transform your farming operations
            </p>
          </div>

          <Tabs defaultValue="crop-rotation" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-8">
              {products.map((product) => (
                <TabsTrigger key={product.id} value={product.id} className="text-xs lg:text-sm">
                  <product.icon className="w-4 h-4 mr-1" />
                  {product.title.split(" ")[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {products.map((product) => (
              <TabsContent key={product.id} value={product.id}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full rounded-2xl shadow-lg"
                    />
                  </div>

                  <div className="space-y-8">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-green-600 rounded-xl flex items-center justify-center">
                          <product.icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-3xl text-gray-900">{product.title}</h3>
                          <p className="text-green-600 font-semibold text-lg">{product.pricing}</p>
                        </div>
                      </div>
                      <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
                    </div>

                    <div>
                      <h4 className="font-heading font-semibold text-xl text-gray-900 mb-4">Complete Feature Set</h4>
                      <ul className="space-y-3">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-heading font-semibold text-xl text-gray-900 mb-4">Proven Benefits</h4>
                      <ul className="space-y-3">
                        {product.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Star className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-4 pt-6">
                      <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                        Start 30-Day Free Trial
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                      <Button
                        size="lg"
                        variant="outline"
                        className="border-green-600 text-green-600 hover:bg-green-50 px-8 bg-transparent"
                      >
                        Schedule Demo
                      </Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Affordable Pricing for Every Farm Size
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose individual tools or get the complete suite. All plans include 30-day free trial and 24/7 support in
              Hindi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 border-green-200 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-green-600 text-white px-4 py-1">Most Popular</Badge>
              </div>
              <CardHeader className="text-center pb-4">
                <CardTitle className="font-heading text-2xl">Complete Suite</CardTitle>
                <div className="text-4xl font-bold text-green-600 mb-2">₹1,499</div>
                <div className="text-gray-600">per month</div>
                <CardDescription>All 6 tools included with premium support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    All 6 AI-powered tools
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Unified dashboard and analytics
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Priority customer support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Advanced reporting and insights
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Multi-language support
                  </li>
                </ul>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Start Free Trial</Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader className="text-center pb-4">
                <CardTitle className="font-heading text-2xl">Individual Tools</CardTitle>
                <div className="text-4xl font-bold text-gray-900 mb-2">₹199-599</div>
                <div className="text-gray-600">per tool per month</div>
                <CardDescription>Choose specific tools based on your needs</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Single tool access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Basic analytics and reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Standard customer support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Mobile and web access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Hindi language support
                  </li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                >
                  Choose Tools
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardHeader className="text-center pb-4">
                <CardTitle className="font-heading text-2xl">Enterprise</CardTitle>
                <div className="text-4xl font-bold text-gray-900 mb-2">Custom</div>
                <div className="text-gray-600">pricing</div>
                <CardDescription>For large farms and agricultural cooperatives</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Custom integrations
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Dedicated account manager
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    On-site training and support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Advanced API access
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    White-label options
                  </li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full border-gray-600 text-gray-600 hover:bg-gray-50 bg-transparent"
                >
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">
            Ready to Transform Your Farm with AI?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join thousands of Indian farmers who are already using BioBloom to increase yields, reduce costs, and build
            sustainable agricultural practices.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg">
              Start 30-Day Free Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg bg-transparent"
            >
              Schedule Demo
            </Button>
          </div>

          <div className="flex items-center justify-center gap-8 text-gray-400 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              No credit card required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              Cancel anytime
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              24/7 Hindi support
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
