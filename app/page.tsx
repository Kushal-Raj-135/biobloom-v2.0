"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FadeIn, SlideUp, SlideLeft, SlideRight, ScaleIn } from "@/components/ui/animation-wrapper"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { useTranslation } from "@/hooks/use-translation"
import Image from "next/image"
import {
  ArrowRight,
  Leaf,
  Brain,
  Recycle,
  Shield,
  Stethoscope,
  Link,
  Users,
  TrendingUp,
  Globe,
  BarChart3,
  Zap,
  CheckCircle,
  Star,
  MapPin,
} from "lucide-react"

export default function HomePage() {
  const { t, currentLanguage, changeLanguage } = useTranslation()

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header currentLanguage={currentLanguage} onLanguageChange={changeLanguage} />

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-5xl">
          <FadeIn delay={100}>
            <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-200 text-sm px-4 py-2">
              {t("hero.badge")} • Made for Indian Agriculture 🇮🇳
            </Badge>
          </FadeIn>

          <SlideUp delay={150}>
            <h1 className="font-heading font-bold text-5xl md:text-7xl text-gray-900 mb-6 leading-tight">
              {t("hero.title")} <span className="text-green-600">{t("hero.titleHighlight")}</span>
            </h1>
          </SlideUp>

          <SlideUp delay={200}>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed max-w-4xl mx-auto">
              {t("hero.subtitle")}
            </p>
          </SlideUp>

          <SlideUp delay={250}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg">
                {t("hero.cta.primary")}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 text-lg bg-transparent transition-all duration-200 hover:scale-105 hover:shadow-lg"
              >
                {t("hero.cta.secondary")}
              </Button>
            </div>
          </SlideUp>

          {/* Stats Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
            <ScaleIn delay={300}>
              <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border hover:shadow-xl transition-all duration-200 hover:scale-105 group">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-all duration-200">
                  <Users className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-200" />
                </div>
                <div className="font-heading font-bold text-3xl text-gray-900">50,000+</div>
                <div className="text-gray-600 font-medium">{t("hero.stats.farmers")}</div>
              </div>
            </ScaleIn>
            <ScaleIn delay={350}>
              <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border hover:shadow-xl transition-all duration-200 hover:scale-105 group">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-all duration-200">
                  <TrendingUp className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-200" />
                </div>
                <div className="font-heading font-bold text-3xl text-gray-900">45%</div>
                <div className="text-gray-600 font-medium">{t("hero.stats.yield")}</div>
              </div>
            </ScaleIn>
            <ScaleIn delay={400}>
              <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border hover:shadow-xl transition-all duration-200 hover:scale-105 group">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-all duration-200">
                  <Leaf className="w-8 h-8 text-green-600 group-hover:text-white transition-colors duration-200" />
                </div>
                <div className="font-heading font-bold text-3xl text-gray-900">100%</div>
                <div className="text-gray-600 font-medium">{t("hero.stats.organic")}</div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* AI-Powered Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">
                Revolutionary AI for Indian Agriculture
              </h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Experience the future of farming with our cutting-edge artificial intelligence designed specifically for
                Indian soil, climate, and farming practices. From crop prediction to pest management, our AI learns from
                millions of data points to give you precise, actionable insights.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <SlideLeft delay={200}>
              <div className="space-y-8">
                <div className="flex gap-4 group">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">Smart Crop Intelligence</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Our AI analyzes soil conditions, weather patterns, and historical data to recommend the perfect
                      crops for your land. Increase yields by up to 45% with data-driven crop selection and rotation
                      strategies.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">Real-Time Monitoring</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Get instant alerts about pest threats, disease outbreaks, and optimal harvesting times. Our AI
                      monitors satellite imagery and weather data 24/7 to protect your investment.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">Predictive Analytics</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      Forecast market prices, predict weather impacts, and plan your farming calendar with AI-powered
                      insights. Make informed decisions that maximize profitability and minimize risks.
                    </p>
                  </div>
                </div>
              </div>
            </SlideLeft>

            <SlideRight delay={300}>
              <div className="relative group">
                <div className="relative overflow-hidden rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300">
                  <Image
                    src="/one.jpg"
                    alt="AI-powered farming dashboard"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="absolute -top-4 -right-4 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold animate-pulse">
                  AI-Powered
                </div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="py-20 px-4 bg-green-50">
        <div className="container mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">{t("products.title")}</h2>
              <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">{t("products.subtitle")}</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ScaleIn delay={100}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Recycle className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.cropRotation.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.cropRotation.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Soil health optimization
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Seasonal crop recommendations
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Yield prediction analytics
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>

            <ScaleIn delay={150}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Leaf className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.wasteConverter.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.wasteConverter.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Organic waste processing
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Compost optimization
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Revenue stream creation
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>

            <ScaleIn delay={200}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Shield className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.pestPredictor.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.pestPredictor.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Early pest detection
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Organic treatment plans
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Custom fertilizer recommendations
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>

            <ScaleIn delay={250}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Stethoscope className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.vetHelper.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.vetHelper.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Health monitoring
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Disease prevention
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Treatment recommendations
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>

            <ScaleIn delay={300}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Link className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.blockchain.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.blockchain.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Supply chain transparency
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Quality certification
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Direct market access
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>

            <ScaleIn delay={350}>
              <Card className="group hover:shadow-xl transition-all duration-200 border-2 hover:border-green-200 bg-white hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors duration-200">
                    <Brain className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <CardTitle className="font-heading text-xl mb-2">{t("product.aiHub.title")}</CardTitle>
                  <CardDescription className="text-base">{t("product.aiHub.description")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Unified dashboard
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Predictive analytics
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      Multi-language support
                    </li>
                  </ul>
                  <Button variant="ghost" className="text-green-600 hover:text-green-700 p-0 transition-all duration-200 hover:scale-105">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScaleIn>
          </div>

          <SlideUp delay={400}>
            <div className="text-center mt-12">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 transition-all duration-200 hover:scale-105 hover:shadow-lg">
                Explore All Products
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </SlideUp>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-green-50">
        <div className="container mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-6">{t("features.title")}</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">{t("features.subtitle")}</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <SlideLeft delay={200}>
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <Image
                  src="/indian-farmer-smartphone.png"
                  alt="Farmer using BioBloom platform"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </SlideLeft>

            <SlideRight delay={300}>
              <div className="space-y-8">
                <div className="flex gap-4 group">
                  <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <Globe className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">
                      {t("features.multilingual.title")}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{t("features.multilingual.description")}</p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <Leaf className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">
                      {t("features.organic.title")}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{t("features.organic.description")}</p>
                  </div>
                </div>

                <div className="flex gap-4 group">
                  <div className="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                    <Users className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-2xl text-gray-900 mb-3">
                      {t("features.farmerCentric.title")}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{t("features.farmerCentric.description")}</p>
                  </div>
                </div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-6">
                {t("cta.title")}
              </h2>
            </FadeIn>
            <SlideUp delay={100}>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {t("cta.subtitle")}
              </p>
            </SlideUp>

            <SlideUp delay={200}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg transition-all duration-200 hover:scale-105 hover:shadow-lg">
                  {t("cta.primary")}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg bg-transparent transition-all duration-200 hover:scale-105 hover:shadow-lg"
                >
                  {t("cta.secondary")}
                </Button>
              </div>
            </SlideUp>

            <SlideUp delay={300}>
              <div className="flex items-center justify-center gap-8 text-gray-400 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Free 30-day trial
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  24/7 support in Hindi
                </div>
              </div>
            </SlideUp>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
