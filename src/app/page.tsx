import { Hero } from "@/components/sections/hero";
import { InstitutionHead } from "@/components/sections/institution-head";
import { Features } from "@/components/sections/features";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, Award, ShieldCheck } from "lucide-react";
import { INSTITUTE_DETAILS, INSTITUTE_AGE_DISPLAY } from "@/lib/constants";

export default function Home() {
  return (
    <div className="flex flex-col overflow-x-hidden">
      <Hero />
      <InstitutionHead />

      {/* Affiliation Section */}
      <section className="bg-primary py-12 text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:gap-8">
            <span className="text-lg font-medium opacity-80">
              Affiliated with
            </span>
            <div className="font-display text-2xl font-bold tracking-wider sm:text-3xl sm:tracking-widest">
              {INSTITUTE_DETAILS.affiliation.name.toUpperCase()}
            </div>
            <span className="text-sm italic opacity-70">{INSTITUTE_DETAILS.affiliation.city}</span>
          </div>
        </div>
      </section>

      <Features />

      {/* Trust & Academic Section */}
      <section className="py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-display text-3xl font-bold text-primary sm:text-4xl">
                Achieve Academic Excellence in Arts
              </h2>
              <p className="mb-8 text-lg text-foreground/70">
                We don&apos;t just teach art; we prepare you for a professional
                career. Our institute facilitates B.A. and M.A. degree programs
                through recognized university affiliations.
              </p>

              <ul className="mb-10 space-y-4">
                {[
                  { icon: GraduationCap, text: "B.A. & M.A. Degree Courses" },
                  { icon: Award, text: "Recognized Certification" },
                  {
                    icon: ShieldCheck,
                    text: INSTITUTE_AGE_DISPLAY,
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </li>
                ))}
              </ul>

              <Button asChild size="lg" className="bg-primary">
                <Link href="/academic" className="group">
                  Degree Program Details
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl bg-muted overflow-hidden border-2 border-accent/20 relative">
                <Image
                  src="https://images.unsplash.com/photo-1514533212735-5df27d970db0?auto=format&fit=crop&q=80&w=800"
                  alt="Indian Classical Music Session"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-accent p-6 text-primary-foreground shadow-xl hidden sm:block">
                <p className="text-4xl font-bold">4.7</p>
                <p className="text-sm font-medium">Public Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekend CTA */}
      <section className="bg-muted py-20 overflow-hidden">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 font-display text-3xl font-bold text-primary sm:text-4xl">
            Visit Us This Sunday
          </h2>
          <p className="hindi mb-8 text-xl text-primary/70 tracking-wide">
            इस रविवार हमसे मिलें
          </p>
          <p className="mx-auto mb-10 max-w-xl text-lg text-foreground/70">
            Join our specialized Sunday batches (9:00 AM – 5:00 PM) for
            personalized training from expert mentors.
          </p>
          <Button asChild size="lg" className="bg-primary">
            <Link href="/contact">Get Location & Directions</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
