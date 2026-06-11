import { Image as ImageIcon } from "lucide-react";
import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1599422314077-f4dfdaa4cd09?auto=format&fit=crop&q=80&w=600",
    alt: "Indian Classical Dance Kathak",
  },
  {
    src: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=600",
    alt: "Tabla Performance",
  },
  {
    src: "https://images.unsplash.com/photo-1582730147233-88411d31a284?auto=format&fit=crop&q=80&w=600",
    alt: "Artist Painting",
  },
  {
    src: "https://images.unsplash.com/photo-1544911845-1f34a3eb46b1?auto=format&fit=crop&q=80&w=600",
    alt: "Sitar Player",
  },
  {
    src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=600",
    alt: "Singing Classes",
  },
  {
    src: "https://images.unsplash.com/photo-1621508654686-80042c51177c?auto=format&fit=crop&q=80&w=600",
    alt: "Pottery and Craft",
  },
  {
    src: "https://images.unsplash.com/photo-1514533212735-5df27d970db0?auto=format&fit=crop&q=80&w=600",
    alt: "Music Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=600",
    alt: "Harmonium Lesson",
  },
];

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-6xl">
            Gallery
          </h1>
          <p className="hindi text-xl opacity-80">गैलरी</p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-accent/30 bg-muted/30 p-20 text-center">
            <ImageIcon className="mb-6 h-16 w-16 text-primary/40" />
            <h2 className="mb-4 font-display text-2xl font-bold text-primary">
              Moments of Art & Music
            </h2>
            <p className="max-w-md text-foreground/60">
              Capturing the essence of cultural heritage through our classes and
              performances.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {galleryImages.map((image, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden rounded-2xl border-2 border-accent/10 bg-muted transition-all hover:border-accent/40"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                  <p className="text-sm font-medium text-white">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
