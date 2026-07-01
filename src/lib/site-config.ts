export const SITE = {
  name: "Arunkumar K",
  fullName: "ARUNKUMAR K",
  title: "Civil Engineer · Architectural Designer · Graphic Designer",
  tagline: "Engineering Precision. Creative Expression.",
  email: "arunkumar968814@gmail.com",
  phone: "8072582553",
  whatsapp: "8072582553",
  instagram: "arun_kumar_57_",
  instagramUrl: "https://instagram.com/arun_kumar_57_",
  location: "Padappai, Tambaram, Tamil Nadu, India",
  locationShort: "Tamil Nadu, India",
  mapsQuery: "Padappai, Tambaram, Tamil Nadu, India",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/engineering", label: "Engineering" },
  { to: "/graphic-design", label: "Graphic Design" },
  { to: "/skills", label: "Skills" },
  { to: "/experience", label: "Experience" },
  { to: "/education", label: "Education" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export const ENGINEERING_CATEGORIES = [
  "Planning & Documentation",
  "Visualization Studio",
] as const;

export const ENGINEERING_SUBSKILLS = {
  "Planning & Documentation": [
    "Floor Planning",
    "CAD Drafting",
    "Working Drawings",
    "Construction Documentation",
    "Space Planning",
  ],
  "Visualization Studio": [
    "Exterior Design",
    "Interior Design",
    "Architectural Rendering",
    "Revit Models",
    "Walkthrough Animation",
  ],
} as const;

export const GRAPHIC_CATEGORIES = [
  "Brand Identity",
  "Packaging Design",
  "Social Media",
  "Business Cards",
  "Catalogues",
  "Poster Design",
  "Motion Graphics",
  "Video Editing",
] as const;

export const CIVIL_SKILLS = ["AutoCAD", "Revit", "STAAD Pro", "QGIS"] as const;
export const DESIGN_SKILLS = ["Photoshop", "Canva", "Video Editing", "Motion Graphics"] as const;

export const EDUCATION = {
  college: "Saveetha Engineering College",
  degree: "B.E Civil Engineering",
  expected: "2027",
  certificates: ["AutoCAD", "Revit"],
} as const;

export const EXPERIENCE = [
  {
    role: "Civil Engineering Intern",
    org: "Atom Civil Engineers",
    kind: "Internship",
    description:
      "Site documentation, drafting support, and coordination on active residential and commercial builds.",
  },
  {
    role: "Freelance Graphic Designer",
    org: "Bodilicious",
    kind: "Freelance",
    description:
      "Brand identity, packaging, and social media content for a fitness lifestyle label.",
  },
] as const;
