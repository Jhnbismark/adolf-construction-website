/**
 * ============================================================
 *  SINGLE SOURCE OF TRUTH — Adolf Construction & Logistics
 * ============================================================
 *  Every page and component reads from this file.
 *  To update the site, edit ONLY this file, then redeploy.
 *
 *  PLACEHOLDER content is marked with  // TODO: replace
 *  Swap these out as the client sends real details.
 * ============================================================
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide-style icon name or emoji fallback; map in the component
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: string;
  description: string;
  image: string; // placeholder Unsplash URL until real photo provided
}

export interface SocialLink {
  platform: string;
  url: string; // leave "" to hide — components must skip empty links
}

export interface SiteData {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    legalName: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    siteUrl: string; // TODO: replace with real domain
  };
  contact: {
    phonePrimary: string;
    phoneSecondary: string;
    email: string;
    address: string;
    hours: string;
    formspreeId: string; // TODO: replace YOUR_FORM_ID
  };
  about: {
    intro: string;
    story: string;
    mission: string;
    whyChooseUs: { title: string; description: string }[];
  };
  stats: { value: string; label: string }[];
  services: Service[];
  projects: Project[];
  social: SocialLink[];
}

export const site: SiteData = {
  company: {
    name: "Adolf Construction & Logistics Co. Ltd",
    shortName: "Adolf Construction",
    tagline: "Creating Spaces for Future Generations.",
    legalName: "Adolf Construction & Logistics Co. Ltd", // TODO: confirm registered name
  },

  seo: {
    defaultTitle:
      "Adolf Construction & Logistics Co. Ltd | Building, Materials & Logistics in Uganda",
    defaultDescription:
      "Adolf Construction & Logistics Co. Ltd delivers quality construction, building materials supply, and reliable logistics services across Uganda. Creating spaces for future generations.",
    siteUrl: "https://adolfconstruction.co.ug", // TODO: replace with real domain
  },

  contact: {
    phonePrimary: "+256 775 924 856",
    phoneSecondary: "+256 751 729 501",
    email: "ok.adolf2024@gmail.com",
    address: "Capital Shoppers Plaza, Nakasero — Suite No. 320, Kampala, Uganda",
    hours: "Mon – Fri: 8:00 AM – 6:00 PM · Sat: 9:00 AM – 2:00 PM", // TODO: confirm
    formspreeId: "mvznpwdj",
  },

  about: {
    intro:
      "Adolf Construction & Logistics Co. Ltd is a Ugandan construction company committed to delivering durable, high-quality structures and dependable support services that stand the test of time.",
    // TODO: replace with the client's real founding story when provided
    story:
      "Founded on a simple principle — that the spaces we build today shape the lives of generations to come — Adolf Construction & Logistics Co. Ltd brings together skilled professionals, quality materials, and disciplined project management to deliver work we are proud to put our name on. From foundations to finishing, and from sourcing materials to moving them where they are needed, we handle every stage with care and accountability.",
    mission:
      "To build lasting value for our clients and communities through quality construction, reliable material supply, and efficient logistics — always delivered with integrity.",
    whyChooseUs: [
      {
        title: "Quality That Lasts",
        description:
          "We build to standards that endure, using the right materials and proven methods on every project.",
      },
      {
        title: "End-to-End Capability",
        description:
          "Construction, materials, and logistics under one roof — fewer moving parts, smoother delivery for you.",
      },
      {
        title: "On Time, On Budget",
        description:
          "Disciplined planning and clear communication keep your project on schedule and within scope.",
      },
      {
        title: "Local Expertise",
        description:
          "Deep understanding of building, sourcing, and transport conditions across Uganda.",
      },
    ],
  },

  // TODO: replace with real, verifiable numbers once the company has them
  stats: [
    { value: "10+", label: "Projects Delivered" },
    { value: "15+", label: "Skilled Team Members" },
    { value: "100%", label: "Commitment to Quality" },
    { value: "24/7", label: "Logistics Support" },
  ],

  services: [
    {
      id: "construction",
      name: "Building & Construction",
      description:
        "Residential, commercial, and institutional construction — from groundworks and structural work to finishing. We deliver safe, durable buildings built to specification.",
      icon: "building-2",
    },
    {
      id: "materials",
      name: "Building Materials Supply",
      description:
        "Reliable sourcing and supply of quality construction materials — cement, aggregates, steel, and more — delivered to your site when you need them.",
      icon: "package",
    },
    {
      id: "logistics",
      name: "Logistics & Transport",
      description:
        "Efficient haulage and site logistics. We move materials, equipment, and supplies across Uganda with dependable scheduling and handling.",
      icon: "truck",
    },
    {
      id: "renovation",
      name: "Renovation & Remodeling",
      description:
        "Upgrading and restoring existing structures — extensions, refurbishments, and improvements that add value and extend the life of your property.",
      icon: "hammer",
    },
    {
      id: "project-management",
      name: "Project Management",
      description:
        "Coordinated oversight of your project from planning to handover, keeping cost, quality, and timelines firmly under control.",
      icon: "clipboard-check",
    },
    {
      id: "site-works",
      name: "Site Works & Infrastructure",
      description:
        "Site preparation, access, drainage, and supporting infrastructure that lay the groundwork for successful builds.",
      icon: "shovel",
    },
  ],

  // Real project photos from active Adolf Construction sites in Uganda.
  // TODO: confirm exact project names, locations, and any client details before publishing.
  projects: [
    {
      id: "p1",
      title: "Multi-Storey Structural Works",
      location: "Kampala, Uganda",
      category: "Construction",
      description:
        "Reinforced-concrete column and frame works for a multi-storey building, executed with engineered steel formwork and rebar to structural specification.",
      image: "/projects/structural-columns.jpg",
    },
    {
      id: "p2",
      title: "Foundation & Masonry Works",
      location: "Kampala, Uganda",
      category: "Materials",
      description:
        "Foundation walling and masonry on a sloping site — quality bricks, blocks, and cement sourced and laid to form a solid, level base for the structure above.",
      image: "/projects/foundation-masonry.jpg",
    },
    {
      id: "p3",
      title: "Basement Excavation & Site Works",
      location: "Kampala, Uganda",
      category: "Site Works",
      description:
        "Deep basement excavation with secured retaining faces and safety netting, preparing the substructure for a major build on a constrained urban site.",
      image: "/projects/basement-excavation.jpg",
    },
    {
      id: "p4",
      title: "Earthworks Haulage & Site Logistics",
      location: "Kampala, Uganda",
      category: "Logistics",
      description:
        "Excavator and tipper-truck operations moving spoil and materials through foundation excavation — coordinated plant and haulage keeping the site on schedule.",
      image: "/projects/site-logistics.jpg",
    },
    {
      id: "p5",
      title: "Site Survey & Project Supervision",
      location: "Kampala, Uganda",
      category: "Project Management",
      description:
        "Setting out and level checks with surveying instruments — disciplined measurement and supervision keeping the works accurate from groundworks to handover.",
      image: "/projects/site-survey.jpg",
    },
    {
      id: "p6",
      title: "Rooftop Finishing Works",
      location: "Kampala, Uganda",
      category: "Renovation",
      description:
        "Screeding and tiled finishing across a rooftop terrace — durable, weather-ready finishes that complete and protect the structure.",
      image: "/projects/finishing-works.jpg",
    },
  ],

  // Leave url as "" to hide a platform. TODO: add the client's real handles.
  social: [
    { platform: "facebook", url: "" },
    { platform: "instagram", url: "" },
    { platform: "linkedin", url: "" },
    { platform: "whatsapp", url: "" },
  ],
};

export default site;
