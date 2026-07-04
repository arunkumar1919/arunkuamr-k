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
  location: "Chennai, Tamil Nadu, India",
  locationShort: "Chennai, Tamil Nadu",
  availability: "Chennai, Tamil Nadu, India",
  mapsQuery: "Chennai, Tamil Nadu, India",
} as const;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/engineering", label: "Engineering" },
  { to: "/graphic-design", label: "Graphic Design" },
  { to: "/profile", label: "Professional Profile" },
  { to: "/testimonials", label: "Client Feedback" },
  { to: "/contact", label: "Contact" },
] as const;

export const ENGINEERING_CATEGORIES = [
  "Planning & Drafting",
  "Visualization Studio",
] as const;

export const ENGINEERING_SUBSKILLS = {
  "Planning & Drafting": [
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
    "SketchUp Models",
    "Enscape Visualization",
    "D5 Render Visualization",
    "Walkthrough Animation",
  ],
} as const;

export const GRAPHIC_CATEGORIES = [
  "Brand Identity",
  "Packaging Design",
  "Digital Design",
  "Video Editing",
] as const;

export const GRAPHIC_SUBSKILLS = {
  "Brand Identity": ["Logo Design", "Brand Identity"],
  "Packaging Design": ["Product Packaging", "Label Design", "Catalogue Design"],
  "Digital Design": ["Social Media Posts", "Posters", "Flyers", "Business Cards", "Banners"],
  "Video Editing": ["Reels", "Promotional Videos", "Motion Videos"],
} as const;

export const ENGINEERING_SOFTWARE = [
  "AutoCAD",
  "Revit Architecture",
  "SketchUp",
  "Enscape",
  "D5 Render",
] as const;

export const GRAPHIC_SOFTWARE = [
  "Adobe Photoshop",
  "Canva",
  "Video Editing",
] as const;

export const CIVIL_SKILLS = [
  { name: "AutoCAD", level: 90 },
  { name: "Revit Architecture", level: 80 },
  { name: "SketchUp", level: 90 },
  { name: "Enscape", level: 95 },
  { name: "D5 Render", level: 85 },
] as const;

export const DESIGN_SKILLS = [
  { name: "Adobe Photoshop", level: 95 },
  { name: "Canva", level: 95 },
  { name: "Video Editing", level: 80 },
] as const;

export const EDUCATION = {
  college: "Saveetha Engineering College",
  degree: "B.E Civil Engineering",
  expected: "2027",
  certificates: ["AutoCAD", "Revit"],
} as const;

export const EXPERIENCE = [
  {
    role: "Civil Engineering Intern (Design)",
    org: "Atom Civil Engineers",
    kind: "Internship",
    description:
      "Worked on residential and commercial building projects, assisting with space planning, CAD drafting, working drawings, construction documentation, Revit modeling, and 3D architectural visualization. Supported design coordination and project documentation while developing BIM and 3D visualization workflows.",
  },
  {
    role: "Freelance Graphic Designer",
    org: "Bodilicious",
    kind: "Freelance",
    description:
      "Brand Catalogue Design, Packaging Design, and Brand Identity for a fitness lifestyle label.",
  },
] as const;
