"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { INSTITUTE_DETAILS } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 0.75, scale: 1 }}
      whileHover={{ opacity: 1, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 transition-opacity duration-300 sm:bottom-8 sm:right-8 sm:opacity-100"
    >
      <Link
        href={`https://wa.me/${INSTITUTE_DETAILS.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg backdrop-blur-sm transition-all hover:bg-[#128C7E] hover:shadow-xl sm:h-14 sm:w-14"
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 1024 1024" 
          fill="none" 
          className="h-8 w-8 transition-transform group-hover:rotate-12 sm:h-10 sm:w-10"
        >
          <path d="M522 141c-201.581 0-365 163.419-365 365 0 66.322 17.689 128.507 48.606 182.101L157 871l189.617-44.827C398.664 854.744 458.429 871 522 871c201.581 0 365-163.419 365-365S723.581 141 522 141m0 664.624c-61.002 0-117.746-18.236-165.081-49.545L244.891 784.61l31.423-107.074C242.322 628.944 222.376 569.801 222.376 506c0-165.48 134.144-299.624 299.624-299.624S821.624 340.52 821.624 506 687.48 805.624 522 805.624" fill="currentColor"/><path d="m607.527 554.187 88.309 41.638c4.056 1.912 6.652 6.022 6.287 10.49-.96 11.619-5.617 34.911-26.497 55.784-58.934 58.934-164.75-7.739-169.049-10.321-26.023-13.979-50.762-32.688-74.203-56.136-23.441-23.441-42.157-48.18-56.136-74.203-2.582-4.299-69.255-110.122-10.321-169.049 20.879-20.88 44.165-25.537 55.784-26.497 4.468-.365 8.578 2.231 10.491 6.287l41.637 88.309a10.935 10.935 0 0 1-2.163 12.41l-31.039 31.039c-6.712 6.712-8.685 17.162-4.062 25.455 11.322 20.312 26.55 39.866 44.199 57.859 17.993 17.642 37.554 32.877 57.859 44.199 8.294 4.624 18.743 2.657 25.455-4.062l31.039-31.039a10.96 10.96 0 0 1 12.41-2.163" fill="currentColor"/></svg>
      </Link>
    </motion.div>
  );
}
