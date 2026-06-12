import { GraduationCap, Award, BookOpen, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { INSTITUTE_DETAILS } from "@/lib/constants";

export default function AcademicPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-6xl">Academic Programs</h1>
          <p className="hindi text-xl opacity-80">शैक्षणिक कार्यक्रम</p>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-display text-3xl font-bold text-primary">B.A. & M.A. Degree Courses</h2>
              <p className="mb-8 text-lg text-foreground/70">
                {INSTITUTE_DETAILS.name.short} facilitates recognized Bachelor’s and Master’s degree programs 
                in Music, Dance, and Fine Arts. Through our affiliation with **{INSTITUTE_DETAILS.affiliation.name}**, 
                students can earn university-equivalent degrees that are valid for government 
                jobs and higher education.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "B.A. in Music/Fine Arts",
                    desc: "A comprehensive 3-year undergraduate program focusing on theoretical and practical mastery."
                  },
                  {
                    title: "M.A. in Music/Fine Arts",
                    desc: "Advanced 2-year postgraduate studies for deep specialization and research."
                  },
                  {
                    title: "Diploma & Certification",
                    desc: "Short-term and long-term certified courses for various skill levels."
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground mt-1">
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{item.title}</h3>
                      <p className="text-foreground/70">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-muted p-10 border-2 border-accent/20">
              <BookOpen className="mb-6 h-12 w-12 text-primary" />
              <h3 className="mb-4 font-display text-2xl font-bold text-primary">Examination Process</h3>
              <p className="mb-6 text-foreground/70">
                Examinations are conducted annually by {INSTITUTE_DETAILS.affiliation.name}. Our institute 
                serves as a primary guidance center, helping students with registration, 
                syllabus coverage, and practical training.
              </p>
              <ul className="mb-8 space-y-3 text-foreground/70">
                <li>• Regular theory and practical mock tests.</li>
                <li>• Personalized feedback from expert examiners.</li>
                <li>• Certification recognized across India.</li>
              </ul>
              <Button asChild className="w-full bg-primary">
                <Link href="/contact">Enquire for Next Batch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
