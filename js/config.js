/* Jprints3D site config
 *
 * This is the only file you need to edit to change links, sponsors,
 * products, the Vote button, or the shop.
 *
 * After any edit (including this file or styles.css), bump the ?v=
 * query on the <script> and <link> tags in index.html, media-kit/index.html,
 * and 404.html (for example ?v=20261127 → ?v=20261128). GitHub Pages can
 * otherwise keep serving a stale cached copy.
 */
window.SITE = {
  siteUrl: "https://jprints3d.com",
  themeColor: "#000000",
  /* Set this after creating a free Cloudflare Web Analytics beacon. */
  analytics: {
    cloudflareToken: ""
  },
  seo: {
    title: "Jprints3D — 3D printed helmets, props & cosplay",
    titleWithVote: "Jprints3D | Vote for Emerging Content Creator of the Year",
    description:
      "3D printed helmets, props and cosplay from Jprints3D. Watch on YouTube, shop inspired pieces, and find partner links."
  },
  profile: {
    name: "Jprints3D",
    bio: "3D printed helmets, props & cosplay.\nFollow for +1% print success.",
    avatar: "assets/avatar.jpg",
    avatarAlt: "Jprints3D logo"
  },
  vote: {
    enabled: true,
    hideAfter: "2027-01-14",
    hideAfterZone: "America/Los_Angeles",
    title: "Vote Jprints3D",
    subtitle: "2026 3D Printing Industry Awards | Emerging Content Creator of the Year",
    url: "https://3dprintingindustry.com/news/voting-opens-for-the-2026-3d-printing-industry-awards-meet-this-years-nominees-256219/",
    image: "assets/vote-badge.png",
    imageAlt: "Nominated for Emerging Content Creator of the Year at the 2026 3D Printing Industry Awards"
  },
  featuredShort: {
    enabled: false,
    url: "",
    label: "Latest Short"
  },
  /* Follower counts come from data/followers.json, refreshed daily by
   * .github/workflows/update-followers.yml. The header total and the large
   * follow buttons use these numbers. A missing, failing, or stale count is
   * hidden; the button itself still shows. */
  followers: {
    enabled: true,
    dataUrl: "data/followers.json",
    showTotal: true,
    totalLabel: "followers",
    minCountToShow: 1000, // hide a platform's own count below this; it still counts toward the header total
    maxAgeDays: 14 // hide a platform whose count has not been verified by the daily refresh in this many days
  },
  /* Icon row order: YouTube, TikTok, Instagram, X, Threads, Facebook */
  socials: [
    { name: "YouTube", icon: "youtube", url: "https://youtube.com/@Jprints3d" },
    { name: "TikTok", icon: "tiktok", url: "https://www.tiktok.com/@jprints3dyt" },
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/jprints3dyt/" },
    { name: "X", icon: "x", url: "https://x.com/Jprints3D" },
    { name: "Threads", icon: "threads", url: "https://www.threads.net/@jprints3dyt" },
    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/1277662328774748" }
  ],
  /* Large follow buttons below the vote card, above Discord. Rendered in
   * follower-count order (highest first). A stale or missing count is omitted
   * from the button, but the button still shows. */
  primary: [
    {
      label: "Watch on YouTube",
      url: "https://youtube.com/@Jprints3d",
      icon: "youtube"
    },
    {
      label: "Follow on TikTok",
      url: "https://www.tiktok.com/@jprints3dyt",
      icon: "tiktok"
    },
    {
      label: "Follow on Instagram",
      url: "https://www.instagram.com/jprints3dyt/",
      icon: "instagram"
    },
    {
      label: "Follow on Facebook",
      url: "https://www.facebook.com/1277662328774748",
      icon: "facebook"
    }
  ],
  shop: {
    enabled: false, // flip to true when the J Prints storefront is public
    label: "Shop Helmets & Props",
    url: "https://j-prints-1754.myshopify.com",
    subtitle: "Inspired helmets & props, made to order",
    /* Only list live products. Leave images/urls blank until the store is public. */
    products: [
      {
        name: "Trap Jaw Inspired Cosplay Helmet",
        price: "$195",
        url: "",
        image: "",
        imageAlt: ""
      },
      {
        name: "He-Man Inspired Cosplay Hair",
        price: "$95",
        url: "",
        image: "",
        imageAlt: ""
      }
    ]
  },
  secondary: [
    {
      label: "Join WePrint3D on Discord",
      url: "https://discord.gg/KhAxrkcyNH",
      icon: "discord"
    },
    {
      label: "Business & custom inquiries",
      url: "mailto:jkj3dp@gmail.com",
      icon: "mail"
    }
  ],
  levelwise: {
    enabled: true,
    label: "My app: Levelwise",
    eyebrow: "My app",
    subtitle: "Goals & habits XP. Free on iOS.",
    /* Logo: Lockup-Horizontal-Dark.png from the Levelwise Brand Kit (Drive: Levelwise-Brand-Kit.zip) */
    logo: "assets/levelwise/lockup-dark.png",
    logoAlt: "Levelwise",
    siteUrl: "https://levelwiseapp.com/",
    appStoreUrl: "https://apps.apple.com/app/levelwise-goals-habits-xp/id6834572106",
    appStoreBadge: "assets/download-on-the-app-store.svg"
  },
  /* Featured first (ELEGOO stays hidden until a URL is added). Then other partners. */
  featuredPartners: [
    {
      enabled: false, // set true and add the official or affiliate URL when Jacob has one
      title: "ELEGOO",
      subtitle: "",
      url: "",
      image: "",
      imageAlt: "ELEGOO"
    },
    {
      enabled: true,
      title: "Creality Official Store",
      subtitle: "3D printers, scanners & materials",
      url: "https://crealityofficialstore.sjv.io/c/6442236/2050362/25652",
      /* Official white logo from creality.com (images/header/creality-logo-white.svg) on a dark tile */
      image: "assets/partners/creality-logo-white.svg",
      imageAlt: "Creality",
      imageWide: true,
      imageTile: "dark"
    }
  ],
  /* Remaining affiliate / partner links, in the Beacons order. Preserve tracking params. */
  links: [
    {
      title: "Do3D",
      subtitle: "Amazing 3D files.",
      url: "https://joincheckmate.com/e/01m7zgd7asv4w41561hkb2d137",
      image: "assets/partners/do3d.png",
      imageAlt: "Do3D"
    },
    {
      title: "Flashforge 3D Printers",
      subtitle: "Best-value machines",
      url: "https://flashforge.sjv.io/c/6442236/3092803/38200",
      /* Black Flashforge logo (from the Beacons thumbnail) on a light tile */
      image: "assets/partners/flashforge.png",
      imageAlt: "Flashforge",
      imageWide: true,
      imageTile: "light"
    },
    {
      title: "BIQU Build Plates",
      subtitle: "Build plates & heatbeds",
      url: "https://tidd.ly/4yWPdKS",
      image: "assets/partners/biqu.jpg",
      imageAlt: "BIQU build plates"
    },
    {
      title: "3D Printing Super Glue",
      subtitle: "",
      url: "https://link.amazon/B02BHwIcc",
      image: "assets/partners/super-glue.jpg",
      imageAlt: "3D printing super glue"
    },
    {
      title: "SWA Sabers",
      subtitle: "Buy 1 Get 2 Free",
      url: "https://swasabers.com/?sca_ref=12430602.RqsC5GSdmNW9T",
      image: "assets/partners/swa-sabers.png",
      imageAlt: "SWA Sabers"
    }
  ],
  footer: {
    disclaimer: "Helmets and props are inspired fan works and are not officially licensed.",
    affiliate: "Some links are affiliate links and may earn a commission."
  },
  mediaKit: {
    title: "Media kit | Jprints3D",
    description: "Jprints3D media kit — bio, platforms, and business contact for partnerships and press.",
    intro: "Jprints3D is a 3D printing creator focused on helmets, props, and cosplay. Follow for +1% print success.",
    contactLabel: "Business inquiries",
    contactEmail: "jkj3dp@gmail.com",
    logoNote: "Please email before using the logo in a feature or campaign.",
    shopNote: "A shop of inspired helmets and props is opening soon.",
    levelwiseNote: "Levelwise is Jacob’s free iOS goals and habits app."
  }
};
