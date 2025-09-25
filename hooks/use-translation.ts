"use client"

import { useState, useEffect } from "react"

// Translation hook
export function useTranslation() {
  const [currentLanguage, setCurrentLanguage] = useState("en")

const translations = {
  en: {
      hero: {
        badge: "Revolutionary AI Platform",
        title: "Transform Your",
        titleHighlight: "Farming Future",
        subtitle: "Harness the power of artificial intelligence to optimize crop yields, predict weather patterns, and revolutionize your agricultural practices with BioBloom's cutting-edge solutions designed specifically for Indian farmers.",
        cta: {
          primary: "Start Your AI Journey",
          secondary: "Watch Demo",
        },
        stats: {
          farmers: "Active Farmers",
          yield: "Yield Increase",
          organic: "Organic Certified",
        },
      },
      products: {
        title: "AI-Powered Solutions",
        subtitle: "Discover our comprehensive suite of intelligent farming tools designed to maximize your agricultural productivity and sustainability.",
      },
      product: {
        cropRotation: {
          title: "Smart Crop Rotation",
          description: "AI-driven crop rotation recommendations based on soil health and climate data.",
        },
        wasteConverter: {
          title: "Waste Converter",
          description: "Transform agricultural waste into valuable compost and organic fertilizers.",
        },
        pestPredictor: {
          title: "Pest Predictor",
          description: "Predict and prevent pest infestations with advanced AI algorithms.",
        },
        vetHelper: {
          title: "Vet Helper",
          description: "AI-powered livestock health monitoring and disease prevention.",
        },
        blockchain: {
          title: "Blockchain Supply Chain",
          description: "Transparent and secure supply chain management for agricultural products.",
        },
        aiHub: {
          title: "AI Hub Dashboard",
          description: "Unified platform for all your AI-powered farming needs.",
        },
      },
      features: {
        title: "Why Choose BioBloom?",
        subtitle: "Our platform is built with Indian farmers in mind, offering features that truly matter for your success.",
        multilingual: {
          title: "Multi-Language Support",
          description: "Available in 12 Indian languages including Hindi, Bengali, Telugu, Marathi, Tamil, and more. Get support in your native language.",
        },
        organic: {
          title: "100% Organic Focus",
          description: "All our recommendations and solutions promote organic farming practices, ensuring sustainable and healthy agricultural production.",
        },
        farmerCentric: {
          title: "Farmer-Centric Design",
          description: "Built by farmers, for farmers. Every feature is designed based on real feedback from Indian agricultural communities.",
        },
      },
      cta: {
        title: "Ready to Transform Your Farming?",
        subtitle: "Join thousands of farmers who are already experiencing the benefits of AI-powered agriculture. Start your journey today with a free trial.",
        primary: "Get Started Free",
        secondary: "Contact Sales",
      },
  },
  hi: {
      hero: {
        badge: "क्रांतिकारी AI प्लेटफॉर्म",
        title: "अपने खेती के",
        titleHighlight: "भविष्य को बदलें",
        subtitle: "कृत्रिम बुद्धिमत्ता की शक्ति का उपयोग करके फसल की पैदावार को अनुकूलित करें, मौसम के पैटर्न की भविष्यवाणी करें और BioBloom के अत्याधुनिक समाधानों के साथ अपने कृषि अभ्यास में क्रांति लाएं जो विशेष रूप से भारतीय किसानों के लिए डिज़ाइन किए गए हैं।",
        cta: {
          primary: "अपनी AI यात्रा शुरू करें",
          secondary: "डेमो देखें",
        },
        stats: {
          farmers: "सक्रिय किसान",
          yield: "उपज में वृद्धि",
          organic: "जैविक प्रमाणित",
        },
      },
      products: {
        title: "AI-संचालित समाधान",
        subtitle: "अपनी कृषि उत्पादकता और स्थिरता को अधिकतम करने के लिए डिज़ाइन किए गए बुद्धिमान खेती उपकरणों के हमारे व्यापक सूट की खोज करें।",
      },
      product: {
        cropRotation: {
          title: "स्मार्ट फसल रोटेशन",
          description: "मिट्टी के स्वास्थ्य और जलवायु डेटा के आधार पर AI-संचालित फसल रोटेशन सिफारिशें।",
        },
        wasteConverter: {
          title: "अपशिष्ट कन्वर्टर",
          description: "कृषि अपशिष्ट को मूल्यवान खाद और जैविक उर्वरकों में बदलें।",
        },
        pestPredictor: {
          title: "कीट भविष्यवक्ता",
          description: "उन्नत AI एल्गोरिदम के साथ कीट संक्रमण की भविष्यवाणी और रोकथाम।",
        },
        vetHelper: {
          title: "पशु चिकित्सा सहायक",
          description: "AI-संचालित पशुधन स्वास्थ्य निगरानी और रोग रोकथाम।",
        },
        blockchain: {
          title: "ब्लॉकचेन आपूर्ति श्रृंखला",
          description: "कृषि उत्पादों के लिए पारदर्शी और सुरक्षित आपूर्ति श्रृंखला प्रबंधन।",
        },
        aiHub: {
          title: "AI हब डैशबोर्ड",
          description: "आपकी सभी AI-संचालित खेती की जरूरतों के लिए एकीकृत प्लेटफॉर्म।",
        },
      },
      features: {
        title: "BioBloom को क्यों चुनें?",
        subtitle: "हमारा प्लेटफॉर्म भारतीय किसानों को ध्यान में रखकर बनाया गया है, जो आपकी सफलता के लिए वास्तव में महत्वपूर्ण सुविधाएं प्रदान करता है।",
        multilingual: {
          title: "बहु-भाषा समर्थन",
          description: "12 भारतीय भाषाओं में उपलब्ध है जिनमें हिंदी, बंगाली, तेलुगु, मराठी, तमिल और अन्य शामिल हैं। अपनी मातृभाषा में समर्थन प्राप्त करें।",
        },
        organic: {
          title: "100% जैविक फोकस",
          description: "हमारी सभी सिफारिशें और समाधान जैविक खेती प्रथाओं को बढ़ावा देते हैं, स्थिर और स्वस्थ कृषि उत्पादन सुनिश्चित करते हैं।",
        },
        farmerCentric: {
          title: "किसान-केंद्रित डिज़ाइन",
          description: "किसानों द्वारा, किसानों के लिए बनाया गया। हर सुविधा वास्तविक भारतीय कृषि समुदायों के फीडबैक के आधार पर डिज़ाइन की गई है।",
        },
      },
      cta: {
        title: "अपनी खेती को बदलने के लिए तैयार हैं?",
        subtitle: "हजारों किसानों में शामिल हों जो पहले से ही AI-संचालित कृषि के लाभों का अनुभव कर रहे हैं। मुफ्त परीक्षण के साथ आज ही अपनी यात्रा शुरू करें।",
        primary: "मुफ्त में शुरू करें",
        secondary: "बिक्री से संपर्क करें",
      },
    },
  }

  const t = (key: string) => {
    const keys = key.split(".")
    let value: any = translations[currentLanguage as keyof typeof translations]
    
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k]
      } else {
        return key // Return key if translation not found
      }
    }
    
    return value
  }

  const changeLanguage = (language: string) => {
    setCurrentLanguage(language)
  }

  return { t, currentLanguage, changeLanguage }
}

// Intersection Observer hook for animations
export function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [ref, setRef] = useState<HTMLElement | null>(null)

  useEffect(() => {
    if (!ref) return

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options
    })

    observer.observe(ref)

    return () => {
      if (ref) {
        observer.unobserve(ref)
      }
    }
  }, [ref, options])

  return [setRef, isIntersecting] as const
}

// Scroll animation hook
export function useScrollAnimation() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return scrollY
}

// Parallax effect hook
export function useParallax(speed = 0.5) {
  const [offset, setOffset] = useState(0)
  const scrollY = useScrollAnimation()

  useEffect(() => {
    setOffset(scrollY * speed)
  }, [scrollY, speed])

  return offset
}
