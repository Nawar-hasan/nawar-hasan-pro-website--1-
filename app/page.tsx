'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Code, Briefcase, GraduationCap, Sparkles, Globe, ChevronRight, Atom } from 'lucide-react'

export default function Page() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar')

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar')
    document.documentElement.lang = lang === 'ar' ? 'en' : 'ar'
    document.documentElement.dir = lang === 'ar' ? 'ltr' : 'rtl'
  }

  const content = {
    ar: {
      hero: {
        title: 'NAWAR_HASAN PRO',
        subtitle: 'منصّة رقمية متكاملة للخدمات البرمجية، المنتجات الرقمية، التعليم، والتوظيف',
        cta1: 'تابع دوراتنا المجانية',
        cta2: 'خدمة مخصصة'
      },
      services: {
        title: 'خدماتنا الاحترافية',
        subtitle: 'حلول متكاملة لجميع احتياجاتك الرقمية',
        section1: {
          title: 'منصة الابتكار',
          desc: 'منصة رقمية تابعة لـ NAWAR_HASAN PRO',
          items: [
            'بيع الكتب الرقمية',
            'بيع الأكواد الجاهزة',
            'تطبيقات جاهزة قابلة للتعديل',
            'مشاريع ربح إلكتروني'
          ],
          button: 'الانتقال إلى منصة الابتكار'
        },
        section2: {
          title: 'المنصة الطلابية',
          desc: 'منصة طلابية تابعة لـ NAWAR_HASAN PRO',
          items: [
            'تنفيذ مشاريع التخرج',
            'مساعدة برمجية احترافية',
            'استشارات أكاديمية',
            'دعم فني مستمر'
          ],
          button: 'الانتقال إلى المنصة الطلابية'
        },
        section3: {
          title: 'منصّة النخبة',
          desc: 'منصّة تعليمية احترافية تابعة لـ NAWAR_HASAN PRO',
          items: [
            'كورسات برمجية متقدمة',
            'تدريب عملي مكثف',
            'شهادات معتمدة',
            'دعم مدى الحياة'
          ],
          button: 'الانتقال إلى منصّة النخبة'
        },
        section4: {
          title: 'منصة التوظيف',
          desc: 'منصة توظيف تقنية تابعة لـ NAWAR_HASAN PRO',
          items: [
            'فرص توظيف تقنية',
            'وكالات توظيف موثوقة',
            'توظيف مهندسين للعمل الحر',
            'مشاريع دولية'
          ],
          button: 'الانتقال إلى منصة التوظيف'
        }
      },
      footer: {
        rights: '© 2024 NAWAR_HASAN PRO. جميع الحقوق محفوظة',
        desc: 'منصة رقمية احترافية متخصصة في الخدمات البرمجية والتقنية'
      }
    },
    en: {
      hero: {
        title: 'NAWAR_HASAN PRO',
        subtitle: 'A comprehensive digital platform for software services, digital products, education, and employment',
        cta1: 'Follow Our Free Courses',
        cta2: 'Custom Service'
      },
      services: {
        title: 'Our Professional Services',
        subtitle: 'Complete solutions for all your digital needs',
        section1: {
          title: 'Innovation Platform',
          desc: 'Digital platform by NAWAR_HASAN PRO',
          items: [
            'Digital books sales',
            'Ready-made code sales',
            'Customizable applications',
            'Profitable digital projects'
          ],
          button: 'Go to Innovation Platform'
        },
        section2: {
          title: 'Student Platform',
          desc: 'Educational platform by NAWAR_HASAN PRO',
          items: [
            'Graduation project execution',
            'Professional programming assistance',
            'Academic consultations',
            'Continuous technical support'
          ],
          button: 'Go to Student Platform'
        },
        section3: {
          title: 'Elite Platform',
          desc: 'Professional educational platform by NAWAR_HASAN PRO',
          items: [
            'Advanced programming courses',
            'Intensive practical training',
            'Certified certificates',
            'Lifetime support'
          ],
          button: 'Go to Elite Platform'
        },
        section4: {
          title: 'Employment Platform',
          desc: 'Technical employment platform by NAWAR_HASAN PRO',
          items: [
            'Technical job opportunities',
            'Trusted recruitment agencies',
            'Freelance engineer hiring',
            'International projects'
          ],
          button: 'Go to Employment Platform'
        }
      },
      footer: {
        rights: '© 2024 NAWAR_HASAN PRO. All rights reserved',
        desc: 'Professional digital platform specialized in software and technical services'
      }
    }
  }

  const t = content[lang]

  return (
    <div className="min-h-screen plasma-bg relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-black/30 border-b border-primary/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image 
                src="/logo.png" 
                alt="NAWAR HASAN Logo" 
                width={60} 
                height={60}
                style={{ width: 'auto', height: '60px' }}
                className="drop-shadow-2xl"
              />
              <div>
                <h1 className="text-2xl font-bold text-primary font-orbitron">
                  NAWAR_HASAN PRO
                </h1>
                <p className="text-xs text-muted-foreground">{lang === 'ar' ? 'التميز الرقمي' : 'Digital Excellence'}</p>
              </div>
            </div>
            
            <Button 
              onClick={toggleLanguage}
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary hover:text-black font-semibold bg-transparent"
            >
              <Globe className="w-4 h-4 mr-2" />
              {lang === 'ar' ? 'EN' : 'AR'}
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Hero Logo */}
            <div className="flex justify-center">
              <div className="relative w-[300px] h-[300px] rounded-full overflow-hidden">
                <Image 
                  src="/logo.png" 
                  alt="NAWAR HASAN Logo" 
                  width={300} 
                  height={300}
                  className="drop-shadow-2xl glow-effect w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
              <span className="text-primary font-orbitron">
                {t.hero.title}
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed max-w-3xl mx-auto">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button 
                size="lg" 
                className="bg-secondary text-black hover:bg-secondary/90 glow-effect text-lg px-8 py-6 font-bold"
                asChild
              >
                <a 
                  href="https://youtube.com/@nawar-hasan?si=3SW2U15ao7EQyAOy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {t.hero.cta1}
                  <ChevronRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-black text-lg px-8 py-6 font-bold bg-transparent"
                asChild
              >
                <a 
                  href="https://wa.me/?text=اريد%20الاستفسار%20عن%20خدمة%20مخصصة" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {t.hero.cta2}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              {t.services.title}
            </h3>
            <p className="text-xl text-foreground/70">
              {t.services.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Innovation Platform */}
            <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-purple-500/50 hover:border-purple-500 transition-all duration-300 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                  <Code className="w-7 h-7 text-purple-400" />
                </div>
                <CardTitle className="text-2xl text-purple-400">{t.services.section1.title}</CardTitle>
                <CardDescription className="text-base">{t.services.section1.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {t.services.section1.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-purple-500 text-white hover:bg-purple-600 font-bold group/btn transition-all" asChild>
                  <a href="https://marketplace.nawar-hasan.pro" target="_blank" rel="noopener noreferrer">
                    <span>{t.services.section1.button}</span>
                    <ChevronRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Student Platform */}
            <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border-green-500/50 hover:border-green-500 transition-all duration-300 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center mb-4 group-hover:bg-green-500/30 transition-colors">
                  <GraduationCap className="w-7 h-7 text-green-400" />
                </div>
                <CardTitle className="text-2xl text-green-400">{t.services.section2.title}</CardTitle>
                <CardDescription className="text-base">{t.services.section2.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {t.services.section2.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-green-500 text-white hover:bg-green-600 font-bold group/btn transition-all" asChild>
                  <a href="https://educational.nawar-hasan.pro" target="_blank" rel="noopener noreferrer">
                    <span>{t.services.section2.button}</span>
                    <ChevronRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Elite Platform */}
            <Card className="bg-gradient-to-br from-secondary/20 to-primary/20 backdrop-blur-sm border-secondary/50 hover:border-secondary transition-all duration-300 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-secondary/20 flex items-center justify-center mb-4 group-hover:bg-secondary/30 transition-colors">
                  <Atom className="w-7 h-7 text-secondary" />
                </div>
                <CardTitle className="text-2xl text-secondary">{t.services.section3.title}</CardTitle>
                <CardDescription className="text-base">{t.services.section3.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {t.services.section3.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-secondary text-black hover:bg-secondary/90 font-bold group/btn transition-all" asChild>
                  <a href="https://copy-643f3dc6.base44.app" target="_blank" rel="noopener noreferrer">
                    <span>{t.services.section3.button}</span>
                    <ChevronRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Employment Platform */}
            <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 backdrop-blur-sm border-orange-500/50 hover:border-orange-500 transition-all duration-300 group">
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-orange-500/20 flex items-center justify-center mb-4 group-hover:bg-orange-500/30 transition-colors">
                  <Briefcase className="w-7 h-7 text-orange-400" />
                </div>
                <CardTitle className="text-2xl text-orange-400">{t.services.section4.title}</CardTitle>
                <CardDescription className="text-base">{t.services.section4.desc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {t.services.section4.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ChevronRight className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-orange-500 text-white hover:bg-orange-600 font-bold group/btn transition-all" asChild>
                  <a href="https://freelancers.nawar-hasan.pro" target="_blank" rel="noopener noreferrer">
                    <span>{t.services.section4.button}</span>
                    <ChevronRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-primary/20 backdrop-blur-sm bg-black/30 mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-6">
            <div className="text-center">
              <h3 className="text-xl font-bold text-primary font-orbitron mb-2">
                NAWAR_HASAN PRO
              </h3>
              <p className="text-sm text-muted-foreground">{t.footer.desc}</p>
            </div>
            
            <div className="flex flex-wrap gap-3 justify-center">
              {/* Instagram */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="https://www.instagram.com/nawar_official001?igsh=bXRpY2ljeGRqa2pm" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </Button>
              {/* Facebook */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
              </Button>
              {/* YouTube */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="https://youtube.com/@nawar-hasan?si=3SW2U15ao7EQyAOy" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </a>
              </Button>
              {/* Kick */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="https://kick.com/nawarhasan" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 18c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7zm-1-11h2v6h-2zm0-4h2v2h-2z"/></svg>
                </a>
              </Button>
              {/* LinkedIn */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="https://www.linkedin.com/in/nawar-hasan-a318693a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
              </Button>
              {/* GitHub */}
              <Button variant="outline" size="icon" className="border-primary/30 hover:border-primary hover:bg-primary/10 bg-transparent cursor-pointer" asChild>
                <a href="https://github.com/Nawar-hasan" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground text-center">
              {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
