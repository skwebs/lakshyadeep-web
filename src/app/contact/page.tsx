import { EnquiryForm } from "@/components/sections/enquiry-form";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { INSTITUTE_DETAILS } from "@/lib/constants";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-5xl">
            Contact Us
          </h1>
          <p className="hindi text-xl opacity-80">संपर्क करें</p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Info */}
            <div className="flex flex-col gap-10">
              <div>
                <h2 className="mb-6 font-display text-2xl font-bold text-primary">
                  Get in Touch
                </h2>
                <p className="mb-8 text-foreground/70">
                  Have questions about our courses or admission process? Reach
                  out to us and we&apos;ll be happy to help you.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">Location</h3>
                      <p className="text-foreground/70">
                        {INSTITUTE_DETAILS.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">
                        Phone & WhatsApp
                      </h3>
                      <div className="flex flex-col text-foreground/70">
                        {INSTITUTE_DETAILS.contact.phoneDisplay.split(",").map((num, i) => (
                          <a 
                            key={i}
                            href={`tel:${num.replace(/\s/g, "")}`}
                            className="hover:text-primary transition-colors"
                          >
                            {num.trim()}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">Sunday Hours</h3>
                      <p className="text-foreground/70">{INSTITUTE_DETAILS.hours.sunday}</p>
                      <p className="text-sm italic text-foreground/50">
                        {INSTITUTE_DETAILS.hours.other}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="h-80 w-full overflow-hidden rounded-2xl border-2 border-accent/20">
                <iframe
                  src={INSTITUTE_DETAILS.address.embedMap}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${INSTITUTE_DETAILS.name.short} Location`}
                ></iframe>
              </div>
            </div>

            {/* Form Section */}
            <div>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
