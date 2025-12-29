"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Globe, Rocket, ShieldCheck, TrendingUp, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react"
import { useState } from "react"

const programs = [
  {
    icon: <Globe className="w-5 h-5" />,
    title: "Global Industry Network",
    description:
      "Direct access to hiring pipelines in over 500+ global companies including top IT and management firms.",
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "Job Switch Strategy",
    description:
      "Specialized frameworks for experienced professionals looking to transition into high-growth leadership roles.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Interview Assurance",
    description:
      "Intensive mock drill cycles designed by industry hiring managers to ensure 100% technical and behavioral readiness.",
  },
  {
    icon: <TrendingUp className="w-5 h-5" />,
    title: "Salary Optimization",
    description:
      "Expert guidance on professional value communication and strategic negotiation to maximize your compensation.",
  },
]

const stats = [
  { value: "10,000+", label: "Professionals Placed" },
  { value: "500+", label: "Partner Companies" },
  { value: "92%", label: "Success Rate" },
  { value: "₹12L", label: "Average Package" },
]

export default function PlacementPage() {
  // <CHANGE> Add state for card hover interactions
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="py-32 md:py-48">
      <div className="container mx-auto px-6">
        {/* <CHANGE> Editorial-style header with animations */}
        <header className="max-w-5xl mb-40 animate-fade-slide-up">
          <span className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-sm mb-6 px-4 py-2 rounded-full glass shadow-luxury">
            <Sparkles className="w-4 h-4" />
            Career Launchpad
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-12 leading-[0.95] text-balance">
            Job Readiness,{" "}
            <span className="italic text-gradient-sage block mt-2">Redefined.</span>
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-relaxed max-w-3xl text-pretty">
            Our Training & Placement program isn't about finding a job—it's about launching a career. We bridge the gap
            between academic theory and industry reality.
          </p>
        </header>

        {/* <CHANGE> Premium two-column layout with enhanced visuals */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-40">
          {/* <CHANGE> Content column with animated feature cards */}
          <div className="space-y-12 animate-fade-slide-up" style={{ animationDelay: "100ms" }}>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-balance">
                Comprehensive Training Ecosystem
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                We provide end-to-end support for candidates across IT, Management, and Strategic domains. Our
                methodology is rooted in real-world corporate requirements.
              </p>
            </div>

            {/* <CHANGE> Feature grid with hover animations */}
            <div className="grid sm:grid-cols-2 gap-6">
              {programs.map((program, i) => (
                <div 
                  key={i} 
                  className="glass rounded-2xl p-6 shadow-luxury hover:shadow-luxury-lg transition-all duration-500 magnetic-container group border-2 border-border/30 hover:border-secondary/30"
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* <CHANGE> Animated icon container */}
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-4 transition-all duration-500 group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:scale-110 group-hover:rotate-6 shadow-luxury">
                    {program.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-gradient-luxury transition-all duration-300">
                    {program.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {program.description}
                  </p>

                  {/* <CHANGE> Glow effect on hover */}
                  {hoveredCard === i && (
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary/30 via-accent/30 to-secondary/30 rounded-2xl -z-10 blur-xl animate-pulse-subtle" />
                  )}
                </div>
              ))}
            </div>

            {/* <CHANGE> Premium CTA button */}
            <Button 
              size="lg" 
              className="rounded-full px-10 h-16 text-lg shadow-luxury-lg hover:shadow-luxury magnetic-container group bg-gradient-to-r from-primary to-foreground" 
              asChild
            >
              <Link href="/contact" className="flex items-center gap-3">
                Apply for Placement Program
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </Button>
          </div>

          {/* <CHANGE> Visual column with floating elements */}
          <div className="relative animate-fade-slide-left" style={{ animationDelay: "200ms" }}>
            {/* <CHANGE> Main image with glass effect */}
            <div className="aspect-[4/5] glass rounded-[3rem] overflow-hidden shadow-luxury-lg group">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1200"
                alt="Professional career development"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
              />
            </div>

            {/* <CHANGE> Animated floating stats card */}
            <div className="absolute -bottom-12 -left-12 glass rounded-3xl p-8 shadow-luxury-lg max-w-[280px] animate-float-elegant border-2 border-border/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_20px_rgba(34,197,94,0.5)]" />
                <span className="text-xs font-bold uppercase tracking-widest">Active Placements</span>
              </div>
              <p className="text-sm font-medium leading-relaxed mb-4">
                Our graduates are currently being placed in 50+ partner companies this month.
              </p>
              <div className="text-3xl font-serif text-gradient-luxury">50+</div>
            </div>

            {/* <CHANGE> Floating badge on top right */}
            <div className="absolute -top-8 -right-8 glass rounded-2xl p-6 shadow-luxury-lg animate-float-elegant" style={{ animationDelay: "2s" }}>
              <div className="text-4xl font-serif text-gradient-sage mb-1">92%</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide">Success Rate</div>
            </div>
          </div>
        </div>

        {/* <CHANGE> Stats section with staggered animations */}
        <section className="mb-40 glass rounded-[3rem] p-12 md:p-16 lg:p-24 shadow-luxury-lg border-2 border-border/30">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-center mb-16 animate-fade-slide-up text-balance">
            Real Results, Real Impact
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group animate-fade-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-serif text-gradient-luxury mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* <CHANGE> Corporate network with marquee and sophisticated styling */}
        <section className="glass-dark rounded-[3rem] p-12 md:p-16 lg:p-24 overflow-hidden relative border-2 border-border/20 shadow-luxury-lg">
          {/* <CHANGE> Ambient background effects */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,var(--secondary)_0%,transparent_70%)] opacity-5" />
          </div>

          <div className="relative z-10 text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 italic animate-fade-slide-up text-balance">
              Direct Access to Global Hiring.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-slide-up text-pretty" style={{ animationDelay: "100ms" }}>
              We leverage our extensive network to provide direct referral paths into organizations that value
              skill-first talent.
            </p>
          </div>

          {/* <CHANGE> Animated marquee with hover pause */}
          <div className="relative flex overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex items-center gap-16 px-8">
                  {["Microsoft", "Amazon", "Deloitte", "Google", "Accenture", "TCS", "Infosys", "Wipro"].map((company) => (
                    <span 
                      key={`${setIndex}-${company}`} 
                      className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold italic text-muted-foreground/30 hover:text-foreground transition-all duration-500 cursor-default"
                    >
                      {company}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
