import { Music, Palette, UserRound, Guitar, Mic2, Brush } from "lucide-react";

const courseList = [
  {
    category: "Music & Vocal",
    hindi: "संगीत एवं गायन",
    icon: Mic2,
    courses: ["Hindustani Classical", "Sugam Sangeet", "Bhajans", "Folk Songs", "Ghazals"]
  },
  {
    category: "Instruments",
    hindi: "वाद्य यंत्र",
    icon: Guitar,
    courses: ["Tabla", "Harmonium", "Keyboard", "Guitar", "Flute", "Dholak"]
  },
  {
    category: "Fine Arts",
    hindi: "चित्रकला",
    icon: Brush,
    courses: ["Sketching", "Drawing", "Oil Painting", "Water Colors", "Craft", "Poster Making"]
  },
  {
    category: "Dance",
    hindi: "नृत्य",
    icon: UserRound,
    courses: ["Kathak (Classical)", "Folk Dance", "Modern Dance"]
  }
];

export default function DepartmentsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-6xl">Our Departments</h1>
          <p className="hindi text-xl opacity-80">हमारे विभाग</p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {courseList.map((item) => (
              <div key={item.category} className="rounded-2xl border-2 border-accent/10 bg-background p-10 transition-all hover:border-accent/30 shadow-sm hover:shadow-md">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-8 w-8" />
                </div>
                <h2 className="font-display text-2xl font-bold text-primary">{item.category}</h2>
                <p className="hindi mb-6 text-lg text-primary/60">{item.hindi}</p>
                
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {item.courses.map((course) => (
                    <div key={course} className="flex items-center gap-2 text-foreground/70">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
