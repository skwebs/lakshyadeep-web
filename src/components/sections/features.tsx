import { Music, Palette, UserRound } from "lucide-react";

const departments = [
  {
    title: "Music & Instruments",
    hindi: "संगीत एवं वाद्य",
    description: "Vocal (Classical, Bhajan, Folk) and Instruments like Tabla, Harmonium, Guitar, and Flute.",
    icon: Music,
  },
  {
    title: "Fine Arts",
    hindi: "चित्रकला",
    description: "Nurturing creativity through Sketching, Oil Painting, Craft, and Poster Making.",
    icon: Palette,
  },
  {
    title: "Dance",
    hindi: "नृत्य",
    description: "Professional training in Kathak (Classical) and various Indian Folk dance forms.",
    icon: UserRound,
  },
];

export function Features() {
  return (
    <section className="bg-muted/30 py-20 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 font-display text-3xl font-bold text-primary sm:text-4xl">Our Departments</h2>
          <p className="hindi text-xl text-primary/70">हमारे विभाग</p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {departments.map((dept) => (
            <div
              key={dept.title}
              className="group rounded-2xl border border-accent/10 bg-background p-8 transition-all hover:border-accent/30 hover:shadow-lg"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <dept.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-1 font-display text-xl font-bold text-primary">{dept.title}</h3>
              <p className="hindi mb-4 text-sm font-medium text-primary/60">{dept.hindi}</p>
              <p className="text-foreground/70">{dept.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
