export const siteConfig = {
  brandName: "Valdes Store",
  tagline: "Think, Build and Impact",
  domain: "https://valdesstore.com",
  logoMark: "/images/logo-mark.png",
  logoFull: "/images/logo-full.png",
  bannerPath: "/images/banner-valdes.png",
  contact: {
    // Isi nilai asli di sini. Selama masih berisi tanda "[", kanal terkait disembunyikan.
    whatsappNumber: "[WHATSAPP_NUMBER_PLACEHOLDER]",
    email: "[dederayival19@gmail.com]",
  },
  socials: [
    { name: "Instagram", url: "[INSTAGRAM_URL_PLACEHOLDER]" },
    { name: "TikTok", url: "[TIKTOK_URL_PLACEHOLDER]" },
    { name: "GitHub", url: "[GITHUB_URL_PLACEHOLDER]" },
    { name: "LinkedIn", url: "[LINKEDIN_URL_PLACEHOLDER]" },
  ],
};

export const isConfigured = (value) => Boolean(value) && !value.includes("[");
