import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Sparkles, TrendingUp, Users, Award, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* <CHANGE> Ultra-premium editorial hero with immersive typography */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        {/* <CHANGE> Floating ambient background elements */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl animate-float-elegant" />
          <div className="absolute bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl animate-float-elegant" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            {/* <CHANGE> Premium badge with shimmer effect */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-slide-up shadow-luxury">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-sm font-medium">Trusted by 10,000+ Professionals</span>
            </div>

            {/* <CHANGE> Editorial-style massive headline with text gradient */}
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-serif leading-[0.95] mb-10 animate-fade-slide-up text-balance" style={{ animationDelay: "100ms" }}>
              Every career deserves the{" "}
              <span className="italic text-gradient-sage block mt-2">
                right direction
              </span>
            </h1>

            {/* <CHANGE> Refined subheading with optimal line breaks */}
            <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-16 max-w-3xl mx-auto leading-relaxed animate-fade-slide-up text-pretty" style={{ animationDelay: "200ms" }}>
              A national initiative empowering students and professionals to navigate the modern workforce with confidence and clarity.
            </p>

            {/* <CHANGE> Premium CTA group with magnetic hover effects */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-slide-up" style={{ animationDelay: "300ms" }}>
              <Button 
                size="lg" 
                className="rounded-full px-10 h-16 text-lg shadow-luxury-lg hover:shadow-luxury magnetic-container group bg-gradient-to-r from-primary to-foreground" 
                asChild
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Get Free Career Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-full px-10 h-16 text-lg glass border-2 magnetic-container group" 
                asChild
              >
                <Link href="/services" className="flex items-center gap-2">
                  Explore Services
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                </Link>
              </Button>
            </div>

            {/* <CHANGE> Trust indicators with elegant styling */}
            <div className="mt-20 flex flex-wrap justify-center items-center gap-8 md:gap-12 text-center animate-fade-slide-up" style={{ animationDelay: "400ms" }}>
              {[
                { icon: Users, label: "10,000+", sublabel: "Professionals Placed" },
                { icon: Award, label: "500+", sublabel: "Partner Companies" },
                { icon: TrendingUp, label: "92%", sublabel: "Success Rate" },
              ].map((stat, index) => (
                <div key={index} className="flex flex-col items-center gap-2 group">
                  <stat.icon className="w-6 h-6 text-secondary mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-3xl md:text-4xl font-serif text-gradient-luxury">{stat.label}</div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">{stat.sublabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <CHANGE> Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-subtle">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll to explore</span>
          <div className="w-px h-16 bg-gradient-to-b from-border to-transparent" />
        </div>
      </section>

      {/* <CHANGE> Marquee-style trust section with infinite scroll */}
      <section className="py-16 border-y border-border/40 glass-dark overflow-hidden">
        <div className="container mx-auto px-6 mb-8">
          <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Trusted by industry leaders worldwide
          </p>
        </div>
        <div className="relative flex overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex items-center gap-16 px-8">
                {["Microsoft", "Google", "Amazon", "Deloitte", "Accenture", "TCS", "Infosys", "Wipro"].map((company) => (
                  <span key={`${setIndex}-${company}`} className="text-3xl md:text-4xl font-serif font-bold italic text-muted-foreground/40 hover:text-foreground transition-colors duration-300">
                    {company}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <CHANGE> Enhanced brand intro with parallax-style layout */}
      <section className="py-32 md:py-40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* <CHANGE> Premium image container with hover effects */}
            <div className="relative animate-fade-slide-up">
              <div className="aspect-[4/5] glass rounded-3xl overflow-hidden shadow-luxury-lg group">
                <img
                  src="/professional-mentorship-career-guidance.jpg"
                  alt="Professional career mentorship"
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* <CHANGE> Floating stat card */}
              <div className="absolute -bottom-8 -right-8 glass rounded-2xl p-6 shadow-luxury-lg animate-float-elegant">
                <div className="text-4xl font-serif text-gradient-luxury mb-1">15+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Years Experience</div>
              </div>
            </div>

            {/* <CHANGE> Content with refined typography */}
            <div className="animate-fade-slide-left">
              <span className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-sm mb-6 px-4 py-2 rounded-full glass">
                <Sparkles className="w-4 h-4" />
                Our Mission
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 leading-[1.1] text-balance">
                A National Initiative for Professional Growth
              </h2>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
                <p>
                  India Career Support is more than just a consultancy. We are a community-driven initiative dedicated
                  to bridging the gap between education and employment.
                </p>
                <p>
                  Our platform brings together industry veterans and aspiring talent through a refined ecosystem of
                  mentorship, skill development, and job readiness programs.
                </p>
                
                {/* <CHANGE> Premium feature list with hover animations */}
                <ul className="space-y-4 pt-6">
                  {[
                    "Expert Career Counselling",
                    "Direct Industry Mentorship",
                    "Comprehensive Upskilling",
                    "Global Job Placement",
                  ].map((item, index) => (
                    <li 
                      key={item} 
                      className="flex items-center gap-4 text-foreground font-medium group hover:translate-x-2 transition-transform duration-300"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary/30 transition-colors duration-300">
                        <CheckCircle2 className="text-secondary w-5 h-5" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
