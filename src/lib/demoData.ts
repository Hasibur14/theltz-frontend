import { HeroData } from "@/types/dataTypes";

// For Footer
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export const footerSections: FooterSection[] = [
  {
    title: "Helpful Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
      { label: "Featured", href: "/featured" },
      { label: "Holiday Calendar", href: "/holiday-calendar" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Career", href: "/career" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

// Product data
export const productsData = [
  {
    id: 1,
    productName: "GIF Maker - Make Video to GIFs",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.finflowpro",
      status: true,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/finflow-pro/id123456789",
      status: true,
    },
    description:
      "Synergistically restore cross functional innovation before quality alignments. Phosfluorescently reconceptualize vertical users after focused sources. Progressively productivate effective outside the box thinking whereas robust collaboration and idea-sharing. Interactively empower premium opportunities whereas strategic e-services. Progressively enhance. Appropriately enable 24/7 customer service and excellent expertise. Authoritatively procrastinate fully tested e-business before multimedia based partnerships. Energistically negotiate accurate infrastructures with standardized technologies. Progressively implement long-term high-impact leadership rather than client-centered manufactured products. Conveniently fabricate robust web services after fully tested e-business.Authoritatively unleash inexpensive customer service without quality services. Energistically redefine functionalized results for global web-readiness. Credibly architect cross functional internal or organic sources without 24/365 web services. Competently network innovative total linkage for innovative sources. Intrinsicly create backward-compatible value vis-a-vis integrated results.Energistically reintermediate backend outsourcing with dynamic e-markets. Holisticly envisioneer flexible e-tailers via backward-compatible web.",
  },
  {
    id: 2,
    productName: "VPN for iPhone – Proxy Server",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.mindfulmeditation",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/mindful-meditation/id987654321",
      status: true,
    },
    description:
      "Rapidiously orchestrate ethical deliverables via reliable methodologies. Objectively brand collaborative expertise for turnkey internal or organic sources. Synergistically customize multimedia based models after highly.",
  },
  {
    id: 3,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: true,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: false,
    },
  },
  {
    id: 34573,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: true,
    },
  },
  {
    id: 33,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: true,
    },
  },
  {
    id: 3959063,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: true,
    },
  },
  {
    id: 3334543,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: true,
    },
  },
  {
    id: 3398765,
    productName: "FitTrack Plus",
    image: "https://i.postimg.cc/gkdQTF6K/1273734740.jpg",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: true,
    },
  },
  {
    id: 34566767,
    productName: "FitTrack Plus",
    image: "/images/fittrack-plus.png",
    playStore: {
      link: "https://play.google.com/store/apps/details?id=com.fittrackplus",
      status: false,
    },
    appStore: {
      link: "https://apps.apple.com/us/app/fittrack-plus/id456789123",
      status: false,
    },
  },
];

// *****************************
//           Hero Data
//******************************

export const heroData: HeroData[] = [
  {
    id: 1,
    title: "GIF Maker - Make Video to GIFs",
    subtitle: "Gif Creator & Live Gif Editor",
    icon: "https://i.postimg.cc/rFtZhyvb/pslide-icon-5f71ea5f61fcc.png",
    deviceImage: "https://i.postimg.cc/pLWGPQmf/pslide-5c970bc93c9a5.png",
    appStoreLink: "https://apps.apple.com/",
    playStoreLink: "https://play.google.com/store",
  },
  {
    id: 2,
    title: "Create & Edit Amazing GIFs",
    subtitle: "Professional GIF Tools in Your Pocket",
    icon: "https://i.postimg.cc/7PSvNjQr/pslide-icon-5f71e7a3d9f1b.png",
    deviceImage: "https://i.postimg.cc/ZqXrQ7wt/pslide_5f71e6c503083.png",
    appStoreLink: "https://apps.apple.com/",
    playStoreLink: "https://play.google.com/store",
  },
  {
    id: 3,
    title: "Turn Moments into GIFs",
    subtitle: "Easy Video to GIF Conversion",
    icon: "https://i.postimg.cc/rFtZhyvb/pslide-icon-5f71ea5f61fcc.png",
    deviceImage: "https://i.postimg.cc/KY1PJSrw/pslide_5f71e7a3da598.png",
    appStoreLink: "https://apps.apple.com/",
    playStoreLink: "https://play.google.com/store",
  },
  {
    id: 33,
    title: "Turn Moments into GIFs",
    subtitle: "Easy Video to GIF Conversion",
    icon: "https://i.postimg.cc/7PSvNjQr/pslide-icon-5f71e7a3d9f1b.png",
    deviceImage: "https://i.postimg.cc/KY1PJSrw/pslide_5f71e7a3da598.png",
    appStoreLink: "https://apps.apple.com/",
    playStoreLink: "https://play.google.com/store",
  },
];
