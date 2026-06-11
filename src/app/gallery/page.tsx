import { Image as ImageIcon } from "lucide-react";

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-6xl">Gallery</h1>
          <p className="hindi text-xl opacity-80">गैलरी</p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-accent/30 bg-muted/30 p-20 text-center">
            <ImageIcon className="mb-6 h-16 w-16 text-primary/40" />
            <h2 className="mb-4 font-display text-2xl font-bold text-primary">Moments of Art & Music</h2>
            <p className="max-w-md text-foreground/60">
              We are currently curating the best moments from our cultural events and classes. 
              Photos and videos of student performances will be available here soon.
            </p>
          </div>
          
          {/* Placeholder grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
