import { ShieldCheck, Target, Heart } from "lucide-react";
import { getInstituteAge, INSTITUTE_DETAILS } from "@/lib/constants";

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-6 font-display text-4xl font-bold sm:text-6xl tracking-tight">Preserving Our Heritage</h1>
          <p className="hindi text-2xl opacity-90">सांस्कृतिक विरासत का संरक्षण</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-8 font-display text-3xl font-bold text-primary">Our Journey</h2>
            <p className="mb-6 text-lg text-foreground/70 leading-relaxed">
              For over {getInstituteAge()} years, {INSTITUTE_DETAILS.name.full} has been 
              a cornerstone of artistic education in Hajipur, Bihar. Founded with a vision to 
              bridge the gap between traditional Indian arts and modern education, we have 
              nurtured thousands of students in music, dance, and fine arts.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Our affiliation with **{INSTITUTE_DETAILS.affiliation.name}** ensures that our students receive 
              recognized certification and have the opportunity to pursue higher academic 
              degrees (B.A./M.A.) in their chosen artistic fields.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {[
              {
                title: "Our Mission",
                desc: `To provide world-class training in Indian classical arts while maintaining the Guru-Shishya tradition in a modern setting.`,
                icon: Target
              },
              {
                title: "Our Affiliation",
                desc: `Facilitating professional degrees and recognized certifications through ${INSTITUTE_DETAILS.affiliation.full}.`,
                icon: ShieldCheck
              },
              {
                title: "Our Passion",
                desc: "Believing that every individual has a unique artistic voice waiting to be discovered and nurtured.",
                icon: Heart
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 font-display text-xl font-bold text-primary">{item.title}</h3>
                <p className="text-foreground/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
