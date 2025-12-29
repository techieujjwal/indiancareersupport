"use client"

import { ArrowRight, Lightbulb, GraduationCap, Briefcase, Users, Zap, Award, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

const services = [
  {
    title: "Career Counselling",
    description:
      "Personalized 1:1 sessions for freshers and experienced professionals. We help you identify your core strengths and map out a long-term professional trajectory.",
    tag: "Free Consultation",
    icon: <Users className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Career Mentorship",
    description:
      "Connect with veterans across IT, Management, and emerging domains. Get insider perspectives on industry trends and navigate your professional growth with expert guidance.",
    tag: "Industry Experts",
    icon: <Lightbulb className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Placement Preparation",
    description:
      "Comprehensive support covering resume optimization, mock interviews, and corporate readiness. We ensure you're fully equipped to ace your dream job application.",
    tag: "High Success Rate",
    icon: <GraduationCap className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Personality & Communication",
    description:
      "Build unshakeable confidence and executive presence. Master the art of professional communication to stand out in a globalized, competitive marketplace.",
    tag: "Executive Presence",
    icon: <Zap className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Skill Training & Upskilling",
    description:
      "Hands-on learning modules designed by industry experts. Targeted technical and managerial skill training to keep your professional toolkit future-proof.",
    tag: "Practical Skills",
    icon: <Briefcase className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b671?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Leadership Development",
    description:
      "Cultivating next-gen leaders through strategic thinking and organizational management. Perfect for high-potentials aiming for management and executive roles.",
    tag: "Strategic Focus",
    icon: <Award className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800",
  },
]

export default function ServicesPage() {
  // <CHANGE> Add hover tracking for magnetic card effects
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="py-32 md:py-48">
      <div className="container mx-auto px-6">
        {/* <CHANGE> Enhanced header with staggered animations */}
        <header className="max-w-5xl mb-40 animate-fade-slide-up">
          <span className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-sm mb-6 px-4 py-2 rounded-full glass shadow-luxury">
            <Sparkles className="w-4 h-4" />
            Our Expertise
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-12 leading-[0.95] text-balance">
            Transforming Potential into{" "}
            <span className="italic text-gradient-sage block mt-2">Excellence.</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl leading-relaxed text-pretty">
            We provide a refined ecosystem of career services designed for those who refuse to settle for the ordinary.
          </p>
        </header>

        {/* <CHANGE> Premium grid with staggered entrance animations and hover interactions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-40">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative animate-fade-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* <CHANGE> Glass card with sophisticated shadow and scale transitions */}
              <div className="flex flex-col h-full glass rounded-3xl overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-700 magnetic-container border-2 border-border/30 hover:border-secondary/30">
                {/* <CHANGE> Image container with overlay gradient on hover */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* <CHANGE> Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* <CHANGE> Premium floating tag */}
                  <div className="absolute top-4 left-4">
                    <span className="glass px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-luxury text-foreground">
                      {service.tag}
                    </span>
                  </div>

                  {/* <CHANGE> Animated icon overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/90 backdrop-blur-xl flex items-center justify-center text-secondary-foreground shadow-luxury-lg group-hover:scale-110 transition-transform duration-300">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* <CHANGE> Content area with enhanced spacing */}
                <div className="p-8 lg:p-10 flex flex-col flex-grow">
                  {/* <CHANGE> Icon badge with animated background */}
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 transition-all duration-500 group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:scale-110 group-hover:rotate-6 shadow-luxury">
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-serif mb-4 leading-tight group-hover:text-gradient-luxury transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8 flex-grow text-balance">
                    {service.description}
                  </p>
                  
                  {/* <CHANGE> Animated CTA button */}
                  <Button 
                    variant="ghost" 
                    className="w-fit p-0 hover:bg-transparent group/btn -ml-1" 
                    asChild
                  >
                    <Link href="/contact" className="flex items-center gap-2 font-bold uppercase tracking-widest text-xs text-foreground">
                      Get Started 
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-2" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* <CHANGE> Floating glow effect on active hover */}
              {hoveredIndex === index && (
                <div className="absolute -inset-1 bg-gradient-to-r from-secondary/20 via-accent/20 to-secondary/20 rounded-3xl -z-10 blur-2xl animate-pulse-subtle" />
              )}
            </div>
          ))}
        </div>

        {/* <CHANGE> Ultra-premium CTA banner with immersive design */}
        <section className="relative p-12 md:p-24 lg:p-32 bg-gradient-to-br from-primary via-foreground to-primary text-primary-foreground rounded-[3rem] text-center overflow-hidden shadow-luxury-lg group">
          {/* <CHANGE> Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl animate-float-elegant" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-accent/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl animate-float-elegant" style={{ animationDelay: "3s" }} />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05)_0%,transparent_60%)] group-hover:opacity-100 opacity-0 transition-opacity duration-1000" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            {/* <CHANGE> Badge with shimmer effect */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-xl mb-8 shadow-luxury">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-wider">Limited Slots Available</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 italic leading-tight animate-fade-slide-up text-balance">
              Ready to accelerate your professional journey?
            </h2>
            
            <p className="text-xl lg:text-2xl opacity-90 mb-12 leading-relaxed max-w-2xl mx-auto animate-fade-slide-up text-pretty" style={{ animationDelay: "100ms" }}>
              Book a free consultation with our lead counselors today and take the first step toward the career you
              actually want.
            </p>
            
            {/* <CHANGE> Premium CTA button with magnetic hover */}
            <Button
              size="lg"
              className="rounded-full px-12 h-16 text-lg bg-background text-primary hover:bg-background/90 shadow-luxury-lg hover:shadow-luxury magnetic-container group/cta animate-fade-slide-up"
              style={{ animationDelay: "200ms" }}
              asChild
            >
              <Link href="/contact" className="flex items-center gap-3">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 group-hover/cta:translate-x-2 transition-transform duration-300" />
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}
