import Link from "next/link"
import { Instagram, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border/40">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center text-primary-foreground font-serif text-xl">
                I
              </div>
              <span className="font-serif text-xl tracking-tight uppercase">India Career Support</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs mb-8">
              Every career deserves the right direction. We empower individuals to reach their full potential through
              expert guidance and industry mentorship.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Organization</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Resources</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>
                <Link href="/placement" className="hover:text-primary">
                  Training & Placement
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Career Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-xs mb-8">Legal</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li className="text-xs pt-4 opacity-60">MSME Udyam Registration # UDYAM-UP-28-0184279</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-muted-foreground">Copyright © 2025 India Career Support. All rights reserved.</p>
          <p className="text-xs font-serif italic text-muted-foreground">
            Empowering the next generation of global talent.
          </p>
        </div>
      </div>
    </footer>
  )
}
