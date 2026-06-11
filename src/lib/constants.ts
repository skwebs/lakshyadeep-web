/**
 * Project constants for Lakshya Deep Sangeet & Chitrakala Prashikshan Kendra
 */

export const INSTITUTE_ESTABLISHED_YEAR = 2012;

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
 * Developer Information
 */
export const DEVELOPER_NAME = "Satish Kumar Sharma";
export const DEVELOPER_URL = "https://github.com/skwebs";
