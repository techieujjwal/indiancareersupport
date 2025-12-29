"use client"

import { CheckCircle2, Sparkles, TrendingUp, Users, Award } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="py-32 md:py-48">
      <div className="container mx-auto px-6">
        <header className="max-w-5xl mb-40 animate-fade-slide-up">
          <span className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-sm mb-6 px-4 py-2 rounded-full glass shadow-luxury">
            <Sparkles className="w-4 h-4" />
            Our Story
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-12 leading-[0.95] text-balance">
            Empowering every career,{" "}
            <span className="italic text-gradient-sage block mt-2">every step of the way.</span>
          </h1>
          <p className="text-xl md:text-3xl lg:text-4xl text-muted-foreground leading-relaxed font-light text-pretty max-w-4xl">
            India Career Support is a national initiative dedicated to bridging the critical gap between academic
            excellence and global employability.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-48">
          <div className="relative animate-fade-slide-up">
            <div className="aspect-[4/5] glass rounded-[3rem] overflow-hidden shadow-luxury-lg group">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200"
                alt="India Career Support Collaborative Space"
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass rounded-3xl p-8 shadow-luxury-lg animate-float-elegant border-2 border-border/30 max-w-[280px]">
              <p className="text-sm font-medium leading-relaxed italic text-gradient-luxury">
                "We don't just find jobs; we build sustainable career trajectories for the next generation."
              </p>
            </div>
          </div>

          <div className="space-y-12 animate-fade-slide-left">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-balance">
                A Mission for Impact
              </h2>
              <div className="space-y-8 text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty">
                <p>
                  Founded on the belief that every professional deserves a clear path to success, we've built an
                  ecosystem that goes beyond traditional job placement.
                </p>
                <p>
                  We serve as a strategic partner for students and working professionals, providing the tools,
                  mentorship, and industry connections needed to navigate a rapidly changing global economy.
                </p>

                <ul className="space-y-6 pt-6">
                  {[
                    "MSME Registered Organization (UDYAM-UP-28-0184279)",
                    "National Initiative for Skill Development",
                    "Network of 500+ Global Corporate Partners",
                    "Industry-Led Mentorship Framework",
                  ].map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 text-foreground font-medium group hover:translate-x-2 transition-transform duration-300"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors duration-300 shadow-luxury">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="pt-2">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 border-t border-border/60 pt-32 mb-48">
          {[
            {
              value: "500+",
              label: "Corporate Partners",
              desc: "Direct recruitment channels with leading global enterprises.",
              icon: Award,
            },
            {
              value: "10k+",
              label: "Candidates Guided",
              desc: "Empowering a diverse range of talent across multiple industries.",
              icon: Users,
            },
            {
              value: "98%",
              label: "Success Rate",
              desc: "Measured by career progression and placement achievement.",
              icon: TrendingUp,
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="space-y-6 animate-fade-slide-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                <stat.icon className="w-6 h-6 text-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
                <h3 className="text-6xl md:text-7xl font-serif text-gradient-luxury group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </h3>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xs">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <section className="glass rounded-[4rem] p-16 md:p-32 lg:p-48 text-center relative overflow-hidden shadow-luxury-lg border-2 border-border/30">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="max-w-5xl mx-auto relative z-10">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-16 italic leading-tight animate-fade-slide-up text-balance">
              "Our mission is to bridge the gap between education and employability through personalized guidance and
              practical learning."
            </h2>
            <div className="flex flex-col items-center animate-fade-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-12" />
              <p className="font-bold uppercase tracking-widest text-lg tracking-[0.2em] mb-2">
                India Career Support Team
              </p>
              <p className="text-sm text-muted-foreground uppercase tracking-[0.3em]">National Initiative</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
