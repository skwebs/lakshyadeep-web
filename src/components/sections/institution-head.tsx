"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { INSTITUTE_DETAILS } from "@/lib/constants";
import { Quote } from "lucide-react";

export function InstitutionHead() {
  const { director } = INSTITUTE_DETAILS;

  return (
    <section className="py-20 lg:py-32 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md md:max-w-sm px-4 sm:px-0">
              <div className="aspect-4/5 relative rounded-2xl overflow-hidden border-4 border-background shadow-2xl z-10">
                <Image
                  src={director.image}
                  alt={director.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 500px"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  priority
                />
              </div>
              {/* Decorative elements - now relative to the image container */}
              <div className="absolute -bottom-6 -right-6 h-48 w-48 bg-accent/20 rounded-full blur-3xl z-0" />
              <div className="absolute -top-6 -left-6 h-48 w-48 bg-primary/10 rounded-full blur-3xl z-0" />

              {/* Extra decorative border/frame element */}
              <div className="absolute -inset-4 border border-accent/20 rounded-3xl -z-10 hidden sm:block" />
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6 inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent border border-accent/20">
              Institution Head
            </div>

            <h2 className="mb-2 font-display text-3xl font-bold text-primary sm:text-4xl">
              {director.name}
            </h2>
            <p className="mb-6 text-lg font-medium text-accent">
              {director.designation}
            </p>

            <div className="relative mb-8">
              <Quote className="absolute -left-2 -top-4 h-12 w-12 text-primary/5 -z-10" />
              <p className="text-xl italic text-foreground/80 leading-relaxed text-justify">
                &ldquo;{director.message}&rdquo;
              </p>
            </div>

            <div className="space-y-4 text-foreground/70 text-justify">
              <p>{director.bio}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
