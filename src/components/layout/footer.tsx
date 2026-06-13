import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, Clock } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import {
  getInstituteAge,
  DEVELOPER_NAME,
  DEVELOPER_URL,
  INSTITUTE_DETAILS,
} from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/20 bg-muted/30">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand & Mission */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-8 w-8 overflow-hidden rounded-full border border-accent/20">
                <Image
                  src="/logo.svg"
                  alt={`${INSTITUTE_DETAILS.name.short} Logo`}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold text-primary">
                {INSTITUTE_DETAILS.name.short}
              </span>
            </Link>
            <p className="text-sm text-foreground/70 leading-relaxed">
              Preserving Indian cultural heritage through professional training
              in music, dance, and fine arts for over {getInstituteAge()} years.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                "Home",
                "About",
                "Departments",
                "Academic",
                "Gallery",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-foreground/70 hover:text-primary transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Visit Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-foreground/70">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <a
                  href={INSTITUTE_DETAILS.address.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {INSTITUTE_DETAILS.address.full}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/70">
                <Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {INSTITUTE_DETAILS.contact.phoneDisplay
                    .split(",")
                    .map((num, i) => (
                      <a
                        key={i}
                        href={`tel:${num.replace(/\s/g, "")}`}
                        className="hover:text-primary transition-colors"
                      >
                        {num.trim()}
                      </a>
                    ))}
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-foreground/70">
                <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block">Sundays Only</span>
                  <span>{INSTITUTE_DETAILS.hours.sunday}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Socials & Schedule */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-primary mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4 mb-6">
              <Link
                href={INSTITUTE_DETAILS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                className="text-foreground/70 hover:text-primary transition-colors"
              >
                <FaFacebookF className="h-5 w-5" />
              </Link>
              <Link
                href={INSTITUTE_DETAILS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
                className="text-foreground/70 hover:text-primary transition-colors"
              >
                <FaInstagram className="h-5 w-5" />
              </Link>
              <Link
                href={INSTITUTE_DETAILS.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our YouTube channel"
                className="text-foreground/70 hover:text-primary transition-colors"
              >
                <FaYoutube className="h-5 w-5" />
              </Link>
            </div>
            <div className="rounded-lg bg-primary/5 p-4 border border-primary/10">
              <p className="text-xs font-semibold text-primary uppercase mb-1">
                Affiliation
              </p>
              <p className="text-xs text-foreground/70">
                Recognized by {INSTITUTE_DETAILS.affiliation.full}.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-accent/10 pt-8 text-center">
          <p className="text-xs text-foreground/50">
            &copy; {currentYear} {INSTITUTE_DETAILS.name.full}. All rights
            reserved.
          </p>
          <p className="mt-2 text-xs text-foreground/40">
            Designed & Developed by{" "}
            <Link
              href={DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-primary underline transition-colors"
            >
              {DEVELOPER_NAME}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
