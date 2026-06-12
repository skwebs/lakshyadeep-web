"use client";

import { MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { INSTITUTE_DETAILS } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-4 right-4 z-50 md:bottom-6 md:right-6"
    >
      <Link
        href={`https://wa.me/${INSTITUTE_DETAILS.contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-shadow hover:shadow-xl md:h-14 md:w-14"
      >
        <MessageCircle className="h-6 w-6 fill-current md:h-7 md:w-7" />
      </Link>
    </motion.div>
  );
}
