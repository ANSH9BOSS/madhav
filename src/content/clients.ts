import { CHANNEL_MEDIA, CLIENT_MEDIA, type MediaAsset } from "@/assets/media";

export interface ClientMetric {
  readonly value: string;
  readonly label: string;
}

export interface ClientProject {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly summary: string;
  readonly media: MediaAsset;
  readonly metrics: readonly [ClientMetric, ClientMetric];
}

export interface PublicChannel {
  readonly id: string;
  readonly name: string;
  readonly platform: "YouTube" | "Instagram";
  readonly focus: string;
  readonly url: string;
  readonly media: MediaAsset;
  readonly metrics: readonly [ClientMetric, ClientMetric, ClientMetric];
}

export const CLIENT_PROJECTS: readonly ClientProject[] = [
  {
    id: "grow-with-chitranjan",
    name: "Grow With Chitranjan",
    category: "Personal Branding",
    summary:
      "Built from zero across the first 28 posts with organic reach and no paid ad spend.",
    media: CLIENT_MEDIA.growWithChitranjan,
    metrics: [
      { value: "28L", label: "Reel views" },
      { value: "22L", label: "Reach (30 days)" },
    ],
  },
  {
    id: "adarsh-car-driving-school",
    name: "Adarsh Car Driving School",
    category: "Education & Local Marketing",
    summary:
      "Local reel campaign turning regional reach into student admissions.",
    media: CLIENT_MEDIA.adarshDrivingSchool,
    metrics: [
      { value: "350+", label: "Admissions closed" },
      { value: "1.8L", label: "Views (5 reels)" },
    ],
  },
  {
    id: "kd-handloom-store",
    name: "KD Handloom Store",
    category: "Garments & Wholesale",
    summary:
      "Product showcase reels connecting regional shopkeepers and retail buyers to the store.",
    media: CLIENT_MEDIA.kdHandloom,
    metrics: [
      { value: "3.8L", label: "Views (30 days)" },
      { value: "4,224", label: "Active followers" },
    ],
  },
  {
    id: "hejal-homes",
    name: "Hejal Homes",
    category: "Real Estate",
    summary:
      "Organic property walkthroughs generating direct inquiries and flat and commercial sales.",
    media: CLIENT_MEDIA.hejalHomes,
    metrics: [
      { value: "3.2L", label: "Views (30 days)" },
      { value: "Direct", label: "Closed property deals" },
    ],
  },
  {
    id: "kajal-sharma-makeover",
    name: "Kajal Sharma Makeover",
    category: "Beauty & Bridal Artistry",
    summary:
      "Before-and-after reels driving wedding-season bridal bookings.",
    media: CLIENT_MEDIA.kajalSharmaMakeover,
    metrics: [
      { value: "10L+", label: "Reach (2 months)" },
      { value: "100%", label: "Bridal booking season" },
    ],
  },
  {
    id: "construction-mart",
    name: "Construction Mart",
    category: "Construction & B2B Retail",
    summary:
      "Retail arm of Balajee Cement Pvt. Ltd. positioned for contractors and builders across Motihari.",
    media: CLIENT_MEDIA.constructionMart,
    metrics: [
      { value: "B2B", label: "Balajee Cement retail" },
      { value: "Motihari", label: "Primary region" },
    ],
  },
  {
    id: "abhyaas-iit",
    name: "AbhyaasIIT",
    category: "Education & IIT Coaching",
    summary:
      "Organic academic content and exam guidance built to reach JEE and STEM students.",
    media: CLIENT_MEDIA.abhyaasIit,
    metrics: [
      { value: "Organic", label: "Positioning strategy" },
      { value: "STEM", label: "Student audience" },
    ],
  },
  {
    id: "rameshwars-annapurna",
    name: "Rameshwar's Annapurna",
    category: "Food & Bakery",
    summary:
      "Restaurant and bakery serving Champaran since 1983, brought to modern local feeds.",
    media: CLIENT_MEDIA.rameshwarsAnnapurna,
    metrics: [
      { value: "1983", label: "Serving since" },
      { value: "Champaran", label: "Regional heritage" },
    ],
  },
  {
    id: "ds-bangles-store",
    name: "DS Bangles Store",
    category: "Bangles & Wholesale",
    summary:
      "Product-led short-form catalog reels generating wholesale orders across Bihar and eastern UP.",
    media: CLIENT_MEDIA.dsBangles,
    metrics: [
      { value: "Bihar", label: "Wholesale network" },
      { value: "East UP", label: "Regional orders" },
    ],
  },
] as const;

export const PUBLIC_CHANNELS: readonly PublicChannel[] = [
  {
    id: "tatya-guddu",
    name: "Tatya Guddu",
    platform: "YouTube",
    focus: "Long-form & short-form video",
    url: "https://www.youtube.com/@tatyaguddu07",
    media: CHANNEL_MEDIA.tatyaGuddu,
    metrics: [
      { value: "685K", label: "Subscribers" },
      { value: "299", label: "Videos" },
      { value: "51M", label: "Top video views" },
    ],
  },
  {
    id: "vlogger-raju",
    name: "Vlogger Raju",
    platform: "YouTube",
    focus: "Weekly vlogging",
    url: "https://www.youtube.com/@raju_vloger-b8i",
    media: CHANNEL_MEDIA.vloggerRaju,
    metrics: [
      { value: "8K", label: "Subscribers" },
      { value: "188", label: "Videos" },
      { value: "14K", label: "Top video views" },
    ],
  },
  {
    id: "motihari-wale",
    name: "Motihari Wale",
    platform: "Instagram",
    focus: "Local community page",
    url: "https://www.instagram.com/motihari_waale/",
    media: CHANNEL_MEDIA.motihariWale,
    metrics: [
      { value: "38K+", label: "Followers" },
      { value: "10M+", label: "Monthly impressions" },
      { value: "#1", label: "Local page" },
    ],
  },
] as const;
