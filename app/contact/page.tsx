"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Sparkles, ArrowRight, MessageSquare, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="py-32 md:py-48 min-h-screen bg-gradient-to-b from-background via-muted/10 to-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="animate-fade-slide-up">
            <span className="inline-flex items-center gap-2 text-secondary font-bold uppercase tracking-widest text-sm mb-6 px-4 py-2 rounded-full glass shadow-luxury">
              <Sparkles className="w-4 h-4" />
              Get in Touch
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-12 leading-[0.95] text-balance">
              Let's start a <span className="italic text-gradient-sage block mt-2">conversation.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-16 max-w-xl leading-relaxed text-pretty">
              Whether you're a student seeking your first break or a professional aiming for leadership, our expert
              mentors are here to guide you.
            </p>

            <div className="space-y-8">
              {[
                { icon: Phone, label: "Call Us", value: "+91-98210-48158" },
                {
                  icon: Mail,
                  label: "Email Support",
                  content: (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                          General Queries
                        </p>
                        <p className="text-xl font-medium">support@indiacareersupport.com</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
                          Counselling Related
                        </p>
                        <p className="text-lg">counselling@indiacareersupport.com</p>
                      </div>
                    </div>
                  ),
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "National Initiative for Professional Growth, Registered MSME UDYAM-UP-28-0184279.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-8 group p-6 rounded-3xl glass hover:glass-dark transition-all duration-500 magnetic-container border-2 border-border/30 shadow-luxury"
                >
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-500 shadow-luxury">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                      {item.label}
                    </p>
                    {item.content ? item.content : <p className="text-xl font-medium text-balance">{item.value}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-slide-left" style={{ animationDelay: "200ms" }}>
            <div className="glass p-10 md:p-16 rounded-[3rem] shadow-luxury-lg border-2 border-border/30 relative overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl transition-all duration-1000 group-hover:scale-150" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-12">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-serif">Drop us a message</h2>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">
                      Typical response time: 2 hours
                    </p>
                  </div>
                </div>

                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label
                        htmlFor="name"
                        className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1"
                      >
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="John Doe"
                        className="h-14 bg-muted/20 border-2 border-transparent focus-visible:border-secondary/50 focus-visible:ring-0 transition-all duration-300 rounded-2xl"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="email"
                        className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1"
                      >
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        className="h-14 bg-muted/20 border-2 border-transparent focus-visible:border-secondary/50 focus-visible:ring-0 transition-all duration-300 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label
                        htmlFor="phone"
                        className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        placeholder="+91 00000 00000"
                        className="h-14 bg-muted/20 border-2 border-transparent focus-visible:border-secondary/50 focus-visible:ring-0 transition-all duration-300 rounded-2xl"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="status"
                        className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1"
                      >
                        Your Status
                      </Label>
                      <Select>
                        <SelectTrigger className="h-14 bg-muted/20 border-2 border-transparent focus-visible:border-secondary/50 focus-visible:ring-0 transition-all duration-300 rounded-2xl">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="glass">
                          <SelectItem value="student">Student</SelectItem>
                          <SelectItem value="professional">Working Professional</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="message"
                      className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1"
                    >
                      How can we help?
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your current career challenge or goals..."
                      className="min-h-[180px] bg-muted/20 border-2 border-transparent focus-visible:border-secondary/50 focus-visible:ring-0 transition-all duration-300 resize-none rounded-3xl p-6"
                    />
                  </div>

                  <Button
                    size="lg"
                    className="w-full h-18 rounded-full text-lg font-bold shadow-luxury-lg hover:shadow-luxury group/btn transition-all duration-500 bg-gradient-to-r from-primary to-foreground magnetic-container"
                  >
                    <span className="flex items-center gap-3">
                      Request Free Career Session
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform duration-300" />
                    </span>
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground italic pt-4">
                    <Clock className="w-3 h-3" />
                    <span>A mentor will review your profile and reach out within 24 hours.</span>
                  </div>
                </form>
              </div>
            </div>

            <div className="absolute -z-10 -bottom-10 -left-10 w-full h-full bg-secondary/5 rounded-[4rem] blur-2xl -rotate-3" />
          </div>
        </div>
      </div>
    </div>
  )
}
