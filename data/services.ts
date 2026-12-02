import {
  Code2,
  Globe,
  type LucideIcon,
  Palette,
  PenTool,
  TrendingUp,
  Video,
} from "lucide-react";

export interface StaticService {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
}

export const servicesData: StaticService[] = [
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern frameworks for performance and scalability.",
    features: [
      "Custom website development",
      "E-commerce solutions",
      "Progressive web apps (PWA)",
      "API development & integration",
      "CMS implementation",
      "Performance optimization",
    ],
    technologies: [
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "TypeScript",
      "Prisma",
      "Tailwind CSS",
      "Shadcn UI",
    ],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1774414996/gm-it/kz2m2k4mqizn2wpm9sft.jpg",
  },
  {
    id: "ui-ux-design",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "User-centered design that converts visitors into customers through intuitive interfaces.",
    features: [
      "User research & analysis",
      "Wireframing & prototyping",
      "Visual design",
      "Interaction design",
      "Usability testing",
      "Design systems",
    ],
    technologies: ["Figma", "Adobe XD", "Sketch", "Principle", "Framer"],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1773654954/gm-it/kb8niyeqprtbfopl9ni4.jpg",
  },
  {
    id: "digital-marketing",
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Data-driven marketing strategies that increase visibility and drive qualified leads.",
    features: [
      "Search engine optimization (SEO)",
      "Pay-per-click advertising",
      "Social media marketing",
      "Content marketing",
      "Email marketing",
      "Analytics & reporting",
    ],
    technologies: [
      "Google Analytics",
      "SEMrush",
      "HubSpot",
      "Meta Ads",
      "Google Ads",
    ],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1773655081/gm-it/p2lh3jmzmhpqngytdlm7.jpg",
  },
  {
    id: "branding-graphics",
    icon: PenTool,
    title: "Branding & Graphics",
    description:
      "Complete brand identity development that sets you apart from the competition.",
    features: [
      "Logo design",
      "Brand guidelines",
      "Marketing collateral",
      "Social media graphics",
      "Print design",
      "Presentation design",
    ],
    technologies: [
      "Adobe Creative Suite",
      "Figma",
      "Canva",
      "Illustrator",
      "Photoshop",
    ],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1773655210/gm-it/nijucksciso9ftwd8dmd.jpg",
  },
  {
    id: "video-editing",
    icon: Video,
    title: "Professional Video Editing",
    description:
      "Transform raw footage into engaging, high-quality videos with professional editing, motion graphics, and cinematic effects.",
    features: [
      "Professional video editing",
      "Color correction & grading",
      "Motion graphics & animations",
      "YouTube & social media editing",
      "Promotional & commercial videos",
      "Subtitle & caption integration",
    ],
    technologies: [
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Final Cut Pro",
      "CapCut Pro",
    ],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1773655330/gm-it/xfkzp3kltcxizlrlosqq.jpg",
  },
  {
    id: "custom-software",
    icon: Code2,
    title: "Custom Software Solutions",
    description:
      "Tailored software solutions designed to solve your unique business challenges.",
    features: [
      "Requirements analysis",
      "Architecture design",
      "Agile development",
      "Quality assurance",
      "Deployment & DevOps",
      "Maintenance & support",
    ],
    technologies: [
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Microservices",
    ],
    image:
      "https://res.cloudinary.com/dknitablq/image/upload/v1773655921/gm-it/fxa5q9bxnwjwkdyn3nyz.jpg",
  },
];
