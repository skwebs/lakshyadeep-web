import { EnquiryForm } from "@/components/sections/enquiry-form";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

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
                        Tangol Kadam Ghat Mor, Sanchipatti, Hajipur, Bihar
                        844101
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
                      <p className="text-foreground/70">+91 94725 56539</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">Sunday Hours</h3>
                      <p className="text-foreground/70">09:00 AM – 05:00 PM</p>
                      <p className="text-sm italic text-foreground/50">
                        Mon-Sat: By appointment only
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="h-80 w-full overflow-hidden rounded-2xl border-2 border-accent/20">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.295118407768!2d85.19786189999999!3d25.6946511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5df108c1364d%3A0x31e5a2e9511927f3!2z4KSy4KSV4KWN4KS34KWN4KSv4KSm4KWA4KSqIOCkuOCkguCkl-ClgOCkpCDgpI_gpLXgpIIg4KSa4KS_4KSk4KWN4KSw4KSV4KSy4KS-IOCkquCljeCksOCktuCkv-CkleCljeCkt-CkoyDgpJXgpYfgpILgpKbgpY3gpLA!5e0!3m2!1sen!2sin!4v1781165095951!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lakshya Deep Location"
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
