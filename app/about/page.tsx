"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useTranslation } from "@/hooks/use-translation"
import {
  ArrowRight,
  Leaf,
  Users,
  Target,
  Award,
  Globe,
  Heart,
  Lightbulb,
  TrendingUp,
  MapPin,
  Calendar,
  Mail,
  Linkedin,
  Twitter,
} from "lucide-react"

export default function AboutPage() {
  const { t, currentLanguage, changeLanguage } = useTranslation()

  const founders = [
    {
      name: "Dr. Rajesh Patel",
      role: "Co-Founder & CEO",
      background: "Agricultural Engineer, IIT Delhi",
      experience: "15+ years in AgTech and AI",
      image: "/founder-rajesh-patel.png",
      bio: "Dr. Patel combines deep agricultural knowledge with cutting-edge AI expertise. He has led multiple successful AgTech ventures and holds 12 patents in precision agriculture.",
      linkedin: "#",
      twitter: "#",
      email: "rajesh@biobloom.ai",
    },
    {
      name: "Priya Sharma",
      role: "Co-Founder & CTO",
      background: "Computer Science, Stanford University",
      experience: "12+ years in AI/ML and Product Development",
      image: "/founder-priya-sharma.png",
      bio: "Priya is an AI visionary who previously led machine learning teams at Google and Microsoft. She specializes in developing AI solutions for emerging markets.",
      linkedin: "#",
      twitter: "#",
      email: "priya@biobloom.ai",
    },
    {
      name: "Arjun Singh",
      role: "Co-Founder & Head of Operations",
      background: "MBA, Indian School of Business",
      experience: "10+ years in Rural Development and Operations",
      image: "/founder-arjun-singh.png",
      bio: "Arjun brings grassroots understanding of Indian agriculture. He has worked directly with over 10,000 farmers across 15 states, understanding their real challenges.",
      linkedin: "#",
      twitter: "#",
      email: "arjun@biobloom.ai",
    },
  ]

  const milestones = [
    {
      year: "2021",
      title: "Company Founded",
      description: "BioBloom was founded with a mission to democratize AI for Indian farmers",
    },
    {
      year: "2022",
      title: "First Product Launch",
      description: "Launched Crop Rotation Tool with 1,000 beta farmers across Punjab and Haryana",
    },
    {
      year: "2023",
      title: "Series A Funding",
      description: "Raised ₹50 crores to expand product suite and reach more farmers",
    },
    {
      year: "2024",
      title: "50,000+ Farmers",
      description: "Reached 50,000+ active farmers across 20 states with complete AI suite",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Farmer-First Approach",
      description:
        "Every decision we make is guided by what's best for the farmers we serve. Their success is our success.",
    },
    {
      icon: Lightbulb,
      title: "Innovation with Purpose",
      description:
        "We leverage cutting-edge AI technology to solve real agricultural challenges, not just for the sake of innovation.",
    },
    {
      icon: Globe,
      title: "Accessibility for All",
      description:
        "We believe advanced agricultural technology should be accessible to every farmer, regardless of farm size or location.",
    },
    {
      icon: Leaf,
      title: "Sustainable Agriculture",
      description:
        "We're committed to promoting organic, sustainable farming practices that protect our environment for future generations.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header currentLanguage={currentLanguage} onLanguageChange={changeLanguage} />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-200 text-sm px-4 py-2">
            About BioBloom
          </Badge>

          <h1 className="font-heading font-bold text-5xl md:text-6xl text-gray-900 mb-6 leading-tight">
            Empowering <span className="text-green-600">Indian Agriculture</span> with AI Innovation
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Founded by agricultural experts and AI pioneers, BioBloom is on a mission to transform Indian farming
            through intelligent, accessible, and sustainable technology solutions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">50,000+</div>
              <div className="text-gray-600">Farmers Served</div>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <MapPin className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">20</div>
              <div className="text-gray-600">States Covered</div>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">45%</div>
              <div className="text-gray-600">Avg. Yield Increase</div>
            </div>
            <div className="flex flex-col items-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div className="font-heading font-semibold text-2xl text-gray-900">6</div>
              <div className="text-gray-600">AI-Powered Tools</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/team-working-on-ai-agriculture.png"
                alt="BioBloom team working on AI agriculture solutions"
                className="rounded-2xl shadow-lg"
              />
            </div>

            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-heading font-bold text-3xl text-gray-900">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  To democratize advanced agricultural technology and make AI-powered farming solutions accessible to
                  every Indian farmer, regardless of farm size or location. We believe that technology should serve
                  humanity, especially those who feed our nation.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-heading font-bold text-3xl text-gray-900">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  To create a future where every Indian farmer has access to intelligent, sustainable, and profitable
                  farming solutions. We envision an agricultural ecosystem where technology and traditional wisdom work
                  together to ensure food security and farmer prosperity.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="font-heading font-bold text-3xl text-gray-900">Our Impact</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Since our founding, we've helped farmers increase their yields by an average of 45%, reduce input
                  costs by 30%, and adopt sustainable farming practices. Our technology has directly contributed to
                  improving the livelihoods of over 50,000 farming families across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 px-4 bg-green-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">Meet Our Founders</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our founding team combines deep agricultural expertise, cutting-edge AI knowledge, and grassroots
              understanding of Indian farming challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 bg-white">
                <CardHeader className="text-center pb-4">
                  <div className="relative mx-auto mb-4">
                    <img
                      src={founder.image || "/placeholder.svg"}
                      alt={founder.name}
                      className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-green-100"
                    />
                  </div>
                  <CardTitle className="font-heading text-2xl mb-2">{founder.name}</CardTitle>
                  <Badge className="bg-green-100 text-green-800 mb-2">{founder.role}</Badge>
                  <CardDescription className="text-sm text-gray-600">
                    {founder.background} • {founder.experience}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 text-sm leading-relaxed">{founder.bio}</p>
                  <div className="flex justify-center gap-4 pt-4">
                    <Button variant="ghost" size="sm" className="p-2">
                      <Mail className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2">
                      <Linkedin className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-2">
                      <Twitter className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From a small startup to serving 50,000+ farmers across India - here's how we've grown and evolved.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-green-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <Card className="inline-block p-6 bg-green-50 border-green-200 max-w-md">
                      <div className="flex items-center gap-3 mb-3">
                        <Calendar className="w-5 h-5 text-green-600" />
                        <Badge className="bg-green-600 text-white">{milestone.year}</Badge>
                      </div>
                      <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  <div className="relative">
                    <div className="w-4 h-4 bg-green-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-green-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we build products and serve our farming community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 bg-white">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                      <value.icon className="w-7 h-7 text-green-600 group-hover:text-white" />
                    </div>
                    <CardTitle className="font-heading text-2xl">{value.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base leading-relaxed text-gray-600">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition & Awards */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">Recognition & Awards</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our work has been recognized by leading organizations in agriculture, technology, and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 bg-green-50 border-green-200">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">Best AgTech Startup 2023</h3>
              <p className="text-sm text-gray-600">National Agriculture Innovation Awards</p>
            </Card>

            <Card className="text-center p-6 bg-green-50 border-green-200">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">AI for Good Award</h3>
              <p className="text-sm text-gray-600">Indian AI & Robotics Association</p>
            </Card>

            <Card className="text-center p-6 bg-green-50 border-green-200">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">Top 10 Startups</h3>
              <p className="text-sm text-gray-600">Economic Times Startup Awards</p>
            </Card>

            <Card className="text-center p-6 bg-green-50 border-green-200">
              <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-lg mb-2">Social Impact Award</h3>
              <p className="text-sm text-gray-600">TiE Delhi-NCR</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">Join Our Mission</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Whether you're a farmer looking to transform your operations or a partner wanting to support Indian
            agriculture, we'd love to work with you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg bg-transparent"
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
