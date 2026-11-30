export interface MediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export const BRAND_MEDIA = {
  logo: {
    src: "/images/logo.png",
    alt: "Madhav Creatix",
    width: 2880,
    height: 2880,
  },
  heroBackdrop: {
    src: "/assets/aistudio/image_793a20b7.png",
    alt: "Madhav Creatix warm-lit studio workstation and creative wall",
    width: 4000,
    height: 2252,
  },
  studioProduction: {
    src: "/images/c608326daac1a2a6.jpg",
    alt: "Madhav Creatix film production crew and editing suite inside the studio",
    width: 512,
    height: 279,
  },
  btsStudio: {
    src: "/images/bts-studio.jpg",
    alt: "Madhav Creatix crew on location",
    width: 4000,
    height: 2252,
  },
  btsCamera: {
    src: "/images/bts-camera.jpg",
    alt: "Madhav Creatix camera rig during production",
    width: 4000,
    height: 2252,
  },
} as const satisfies Record<string, MediaAsset>;

export const SERVICE_MEDIA = {
  contentCreation: {
    src: "/images/service-content.jpg",
    alt: "Content creation studio production",
    width: 1024,
    height: 572,
  },
  videoProduction: {
    src: "/images/service-video.jpg",
    alt: "On-location video filming",
    width: 1024,
    height: 572,
  },
  socialMediaManagement: {
    src: "/images/service-social.jpg",
    alt: "Social media management workflow",
    width: 1024,
    height: 572,
  },
  brandGrowth: {
    src: "/images/service-brand.jpg",
    alt: "Brand growth campaign analytics",
    width: 1024,
    height: 572,
  },
  customGrowthPackage: {
    src: "/images/service-custom.jpg",
    alt: "Custom growth strategy planning",
    width: 1024,
    height: 572,
  },
} as const satisfies Record<string, MediaAsset>;

export const CLIENT_MEDIA = {
  growWithChitranjan: {
    src: "/images/dc2a3353bc20c240.jpg",
    alt: "Grow With Chitranjan campaign",
    width: 512,
    height: 286,
  },
  adarshDrivingSchool: {
    src: "/images/8cbef1f5a5e83fbe.jpg",
    alt: "Adarsh Car Driving School campaign",
    width: 512,
    height: 279,
  },
  kdHandloom: {
    src: "/images/e1935a179fb8c380.jpg",
    alt: "KD Handloom Store campaign",
    width: 512,
    height: 279,
  },
  hejalHomes: {
    src: "/images/5ccbce082af3aeb5.jpg",
    alt: "Hejal Homes real estate campaign",
    width: 512,
    height: 286,
  },
  kajalSharmaMakeover: {
    src: "/images/280d7a18d22b4490.jpg",
    alt: "Kajal Sharma Makeover bridal campaign",
    width: 512,
    height: 279,
  },
  constructionMart: {
    src: "/images/250dc2c359957e9e.jpg",
    alt: "Construction Mart campaign",
    width: 512,
    height: 279,
  },
  abhyaasIit: {
    src: "/images/1e402b801ae669d8.jpg",
    alt: "AbhyaasIIT campaign",
    width: 512,
    height: 279,
  },
  rameshwarsAnnapurna: {
    src: "/images/e41210e546dd171a.jpg",
    alt: "Rameshwar's Annapurna campaign",
    width: 512,
    height: 279,
  },
  dsBangles: {
    src: "/images/9034beb300ac9c84.jpg",
    alt: "DS Bangles Store campaign",
    width: 512,
    height: 279,
  },
} as const satisfies Record<string, MediaAsset>;

export const CHANNEL_MEDIA = {
  tatyaGuddu: {
    src: "/images/tatya-logo.jpg",
    alt: "Tatya Guddu YouTube channel avatar",
    width: 900,
    height: 900,
  },
  vloggerRaju: {
    src: "/images/raju-logo.jpg",
    alt: "Vlogger Raju YouTube channel avatar",
    width: 900,
    height: 900,
  },
  motihariWale: {
    src: "/images/motihari-dp.png",
    alt: "Motihari Wale Instagram avatar",
    width: 150,
    height: 150,
  },
} as const satisfies Record<string, MediaAsset>;
