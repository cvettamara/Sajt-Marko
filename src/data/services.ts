import type {
  Service,
  ProcessStep,
  PhilosophyPrinciple,
  ProjectTypeCategory,
} from "@/types";

// SERVICES
export const services: Service[] = [
  {
    title: "Interior Design",
    description:
      "Interior design solutions that balance functionality, spatial character, and material choices.",
  },
  {
    title: "Exterior Design",
    description:
      "Exterior design concepts developed with attention to architectural form, materials, and surroundings.",
  },
  {
    title: "Interior Architecture",
    description:
      "Development of interior spaces through layout, architectural elements, and spatial organization.",
  },
  {
    title: "Space Planning",
    description:
      "Thoughtful organization of space to improve circulation, proportions, and everyday use.",
  },
  {
    title: "Concept Development",
    description:
      "Establishing a clear design direction through spatial ideas, visual references, and material palettes.",
  },
  {
    title: "3D Visualization",
    description:
      "Three-dimensional visualizations that communicate design ideas, atmosphere, and spatial relationships.",
  },
  {
    title: "Furniture Selection",
    description:
      "Furniture selection guided by the proportions, function, and character of each space.",
  },
  {
    title: "Lighting Design",
    description:
      "Lighting concepts that consider functionality, atmosphere, and architectural features.",
  },
  {
    title: "Material Selection",
    description:
      "Coordinated materials and finishes that create a consistent design language.",
  },
  {
    title: "Consultation",
    description:
      "Professional guidance on design direction, spatial organization, and material decisions.",
  },
];

// SERVICE GROUPS (used by the Services page — three areas, all ten services)
export type ServiceGroup = {
  id: string;
  label: string;
  headline: [string, string];
  text: string;
  titles: string[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "design-architecture",
    label: "Design & Architecture",
    headline: ["Form meets", "function."],
    text: "Interior and exterior design developed with attention to spatial character, architectural form and everyday use.",
    titles: [
      "Interior Design",
      "Exterior Design",
      "Interior Architecture",
      "Space Planning",
    ],
  },
  {
    id: "concept-visualization",
    label: "Concept & Visualization",
    headline: ["The art of", "possibility."],
    text: "Every project begins as an idea. Here it is developed into a clear direction and brought into view before anything is built.",
    titles: ["Concept Development", "3D Visualization"],
  },
  {
    id: "details-consultation",
    label: "Details & Consultation",
    headline: ["From vision", "to detail."],
    text: "The design continues beyond the concept, into the furniture, light and materials that give a space its final character.",
    titles: [
      "Furniture Selection",
      "Lighting Design",
      "Material Selection",
      "Consultation",
    ],
  },
];

// APPROACH (short, three phases — to be confirmed with Marko)
export const approachPhases: { title: string; description: string }[] = [
  {
    title: "Understanding the project",
    description:
      "Listening to your needs, studying the space and defining what the project should become.",
  },
  {
    title: "Developing the design",
    description:
      "Shaping the concept into a spatial layout, a material direction and clear visualizations.",
  },
  {
    title: "Refining the details",
    description:
      "Selecting furniture, lighting and finishes until every element works as one.",
  },
];

// PROCESS STEPS (kept for other pages)
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understanding the client, the space, and the project goals through in-depth conversation and site analysis.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "Developing the guiding design concept — mood, materiality, spatial strategy, and visual direction.",
  },
  {
    number: "03",
    title: "Design Development",
    description:
      "Translating the concept into detailed floor plans, elevations, 3D visualizations, and technical drawings.",
  },
  {
    number: "04",
    title: "Material & Furniture Selection",
    description:
      "Curating every material, finish, fixture, and piece of furniture to create a cohesive interior.",
  },
  {
    number: "05",
    title: "Documentation",
    description:
      "Producing comprehensive technical documentation for precise construction and installation.",
  },
  {
    number: "06",
    title: "Implementation",
    description:
      "Supervising the execution on site to ensure the design vision is realized with precision and quality.",
  },
];

// DESIGN PHILOSOPHY
export const philosophyPrinciples: PhilosophyPrinciple[] = [
  {
    title: "Function",
    description:
      "Every design decision begins with how a space will be used. Beauty follows purpose.",
  },
  {
    title: "Material",
    description:
      "Honest materials, carefully selected and thoughtfully combined, give a space its character.",
  },
  {
    title: "Proportion",
    description:
      "The relationship between elements — scale, rhythm, balance — defines how a space feels.",
  },
  {
    title: "Atmosphere",
    description:
      "Light, texture, and spatial quality come together to create an experience beyond the visual.",
  },
];

// PROJECT / CLIENT TYPES
export const projectTypeCategories: ProjectTypeCategory[] = [
  {
    title: "Residential",
    description:
      "Apartments, houses, and villas designed for living.",
  },
  {
    title: "Commercial",
    description:
      "Retail, showroom, and commercial interior projects.",
  },
  {
    title: "Hospitality",
    description:
      "Restaurants, hotels, and hospitality environments.",
  },
  {
    title: "Office",
    description:
      "Workspaces designed for productivity and wellbeing.",
  },
  {
    title: "Renovation",
    description:
      "Transforming existing spaces with considered design.",
  },
  {
    title: "New Construction",
    description:
      "Interior architecture for new-build projects from the ground up.",
  },
];