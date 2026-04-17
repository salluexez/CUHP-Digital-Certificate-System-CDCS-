// Pre-built certificate templates
const templates = {
  modern: {
    id: "modern",
    name: "Modern",
    description: "Clean and contemporary design with blue accents",
    colors: {
      primary: { r: 76, g: 93, b: 137 },
      primaryDim: { r: 64, g: 81, b: 124 },
      text: { r: 43, g: 52, b: 55 },
      muted: { r: 88, g: 96, b: 100 },
      surface: { r: 248, g: 249, b: 250 },
      highlight: { r: 197, g: 212, b: 255 },
    },
    layout: "standard",
  },
  formal: {
    id: "formal",
    name: "Formal",
    description: "Traditional design with gold borders",
    colors: {
      primary: { r: 184, g: 134, b: 11 },
      primaryDim: { r: 139, g: 101, b: 8 },
      text: { r: 30, g: 30, b: 30 },
      muted: { r: 100, g: 100, b: 100 },
      surface: { r: 255, g: 255, b: 255 },
      highlight: { r: 255, g: 215, b: 0 },
    },
    layout: "formal",
  },
  minimal: {
    id: "minimal",
    name: "Minimal",
    description: "Simple and clean with minimal decorations",
    colors: {
      primary: { r: 33, g: 33, b: 33 },
      primaryDim: { r: 66, g: 66, b: 66 },
      text: { r: 50, g: 50, b: 50 },
      muted: { r: 120, g: 120, b: 120 },
      surface: { r: 255, g: 255, b: 255 },
      highlight: { r: 200, g: 200, b: 200 },
    },
    layout: "minimal",
  },
  professional: {
    id: "professional",
    name: "Professional",
    description: "Corporate style with modern aesthetics",
    colors: {
      primary: { r: 25, g: 55, b: 109 },
      primaryDim: { r: 18, g: 40, b: 80 },
      text: { r: 35, g: 35, b: 35 },
      muted: { r: 100, g: 110, b: 130 },
      surface: { r: 245, g: 248, b: 250 },
      highlight: { r: 75, g: 135, b: 210 },
    },
    layout: "professional",
  },
  vibrant: {
    id: "vibrant",
    name: "Vibrant",
    description: "Colorful and contemporary design",
    colors: {
      primary: { r: 255, g: 87, b: 34 },
      primaryDim: { r: 255, g: 64, b: 0 },
      text: { r: 32, g: 32, b: 32 },
      muted: { r: 130, g: 130, b: 130 },
      surface: { r: 255, g: 250, b: 245 },
      highlight: { r: 255, g: 152, b: 0 },
    },
    layout: "vibrant",
  },
};

module.exports = {
  templates,
  getTemplate: (templateId) => templates[templateId] || templates.modern,
  getAllTemplates: () => Object.values(templates),
};
