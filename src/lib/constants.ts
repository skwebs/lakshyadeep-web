/**
 * Project constants for Lakshya Deep Sangeet & Chitrakala Prashikshan Kendra
 */

export const INSTITUTE_ESTABLISHED_YEAR = 2013;

/**
 * Calculates the dynamic age of the institute based on the current year.
 * @returns {number} The number of years since establishment.
 */
export const getInstituteAge = (): number => {
  const currentYear = new Date().getFullYear();
  return currentYear - INSTITUTE_ESTABLISHED_YEAR;
};

/**
 * Formatted string for "X+ Years of Excellence"
 */
export const INSTITUTE_AGE_DISPLAY = `${getInstituteAge()}+ Years of Excellence`;

/**
 * Comprehensive Institute Details
 * Centralized store for all institute information to be used across the site.
 * This can be easily migrated to a database fetch in the future.
 */
export const INSTITUTE_DETAILS = {
  name: {
    full: "Lakshyadeep Sangeet Evam Chitrakala Prashikshan Kendra",
    short: "Lakshyadeep",
    hindi: "लक्ष्यदीप संगीत एवं चित्रकला प्रशिक्षण केंद्र",
    hindiShort: "लक्ष्यदीप संस्थान",
  },
  contact: {
    phone: "+91 94725 56539, +91 99311 55509",
    phoneDisplay: "+91 94725 56539, +91 99311 55509",
    whatsapp: "+919472556539", // Sanitized for URL
    whatsappDisplay: "+91 94725 56539",
    email: null,
  },
  address: {
    full: "Tangaul Kadam Ghat Mod, Hajipur, Vaishali, Bihar 844101",
    hindi: "तंगौल कदम घाट मोड़ हाजीपुर वैशाली बिहार पिन 844101",
    googleMaps: "https://maps.app.goo.gl/kQRurwaHtzMTSTs19",
    embedMap: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3595.295118407768!2d85.19786189999999!3d25.6946511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed5df108c1364d%3A0x31e5a2e9511927f3!2z4KSy4KSV4KWN4KS34KWN4KSv4KSm4KWA4KSqIOCkuOCkguCkl-ClgOCkpCDgpI_gpLXgpIIg4KSa4KS_4KSk4KWN4KSw4KSV4KSy4KS-IOCkquCljeCksOCktuCkv-CkleCljeCkt-CkoyDgpJXgpYfgpILgpKbgpY3gpLA!5e0!3m2!1sen!2sin!4v1781165095951!5m2!1sen!2sin",
  },
  hours: {
    primary: "Sundays Only: 09:00 AM – 05:00 PM",
    sunday: "09:00 AM – 05:00 PM",
    other: "Mon-Sat: By appointment only",
  },
  social: {
    facebook: "https://www.facebook.com/LDMusichajipur9santosh",
    instagram: "https://www.instagram.com/lakshydeep_sangeet__chitrkala_",
    youtube: "https://www.youtube.com/@l.dmusichajipur9santosh280",
  },
  director: {
    name: "Santosh Kumar",
    designation: "Founder & Director",
    bio: "A dedicated artist and educator with over 15 years of experience in preserving and promoting Indian classical arts. Under his vision, Lakshyadeep has grown into a premier institution for cultural education in Hajipur.",
    message: "Welcome to Lakshyadeep Sangeet Evam Chitrakala Prashikshan Kendra. Our mission is to provide a platform where every student can explore their artistic potential and connect with our rich cultural heritage. We don't just teach art; we nurture souls and prepare the next generation of professional artists.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800", // Placeholder
  },
  affiliation: {
    name: "Pracheen Kala Kendra",
    city: "Chandigarh",
    full: "Pracheen Kala Kendra, Chandigarh",
  },
};

/**
 * Developer Information
 */
export const DEVELOPER_NAME = "Satish Kumar Sharma";
export const DEVELOPER_URL = "https://github.com/skwebs";
