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
    title: "Jprints3D | 3D Printed Helmets, Props & Cosplay",
    description:
      "Watch my builds on TikTok, YouTube, Instagram & Facebook, grab my favorite 3D printing gear, and vote for me for Emerging Content Creator of the Year."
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
    /* voteDeadline is the end of the main countdown (Pacific). After that,
     * a final-day countdown of finalDayHours runs, then the card can hide.
     * Jacob confirmed the first close is the night of Jan 13, 2027. */
    countdownEnabled: true,
    voteDeadline: "2027-01-13T23:59:59-08:00",
    finalDayHours: 24,
    title: "2026 3D Printing Industry Awards",
    subtitle: "Nominee: Emerging Content Creator of the Year",
    cta: "Vote",
    url: "https://3dprintingindustry.com/news/voting-opens-for-the-2026-3d-printing-industry-awards-meet-this-years-nominees-256219/",
    /* Official site header logo from 3dprintingindustry.com
     * (wp-content/uploads/2019/11/Header-scroll-logo.png). */
    image: "assets/3dpi-logo.png",
    imageAlt: "3D Printing Industry"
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
  /* Single store-link card, shown near the top (after the vote card and latest Short, above the follow buttons).
   * Set enabled:false to hide it. Draft products for later (add url + image once the store is public):
   * Trap Jaw Inspired Cosplay Helmet $195, He-Man Inspired Cosplay Hair $95. */
  shop: {
    enabled: true,
    label: "Shop J Prints",
    subtitle: "Made-to-order 3D-printed helmets & props",
    url: "https://j-prints-1754.myshopify.com",
    ctaLabel: "Shop", // small pill on the right
    image: "assets/shop/jprints-monogram.svg", // 256px JP monogram (from brand logo-square.png, embedded in SVG), shown at 56px
    imageAlt: "J Prints",
    products: []
  },
  secondary: [
    {
      label: "Join WePrint3D on Discord",
      url: "https://discord.gg/KhAxrkcyNH",
      icon: "discord"
    },
    {
      label: "Work with me",
      subtitle: "Media kit & contact",
      url: "/media-kit/",
      icon: "briefcase"
    }
  ],
  /* Email list signup. Submissions go to the Worker in /worker (Cloudflare
   * D1). GitHub Pages cannot store them, and emails must not be committed
   * to this repo. Leave endpoint empty until the Worker is deployed.
   * On localhost, an empty endpoint falls back to
   * http://127.0.0.1:8787/subscribe. */
  signup: {
    enabled: true,
    heading: "Join the list",
    subtitle: "New builds and drops, straight to your inbox",
    buttonText: "Join",
    endpoint: "https://jprints3d-subscribe.denturistfinder.workers.dev/subscribe",
    successMessage: "You're in! Thanks for joining.",
    existsMessage: "You're already on the list.",
    invalidMessage: "Please enter a valid email address.",
    errorMessage: "Something went wrong. Please try again.",
    unavailableMessage: "Signup isn't available right now. Please try again later."
  },
  /* Cards under "My apps & sites".
 Levelwise stays first and keeps
   * device routing (Apple → App Store, Android → Play once set, else website). */
  appsAndSites: {
    heading: "My apps & sites",
    items: [
      {
        id: "levelwise",
        enabled: true,
        label: "Levelwise",
        subtitle: "Goals & habits XP. Free on iOS.",
        /* Official Graphite app icon from Levelwise-Brand-Kit.zip (Logos/AppIcon-512.png) */
        logo: "assets/levelwise/app-icon.png",
        logoAlt: "Levelwise",
        iosUrl: "https://apps.apple.com/app/levelwise-goals-habits-xp/id6834572106",
        webUrl: "https://levelwiseapp.com/",
        /* Set this to the Play Store URL when the Android app launches.
         * Until then, Android uses webUrl like other non-Apple devices. */
        androidUrl: ""
      },
      {
        id: "3dranked",
        enabled: true,
        label: "3DRanked",
        subtitle: "Find your next 3D printer",
        url: "https://3dranked.com/",
        /* Official site mark from 3dranked.com/assets/mark.svg
         * (favicon/logo). Brand accent is #c32d25; mark fill is #c92f27. */
        logo: "assets/3dranked/mark.svg",
        logoAlt: "3DRanked",
        logoTile: "light",
        cta: "Website"
      }
    ]
  },
  /* One Affiliates list (ELEGOO stays hidden until a URL is added). Creality first, then the rest in the previous order. Preserve tracking params. */
  affiliates: [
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
      title: "Creality Ender-3 V3 Mega",
      subtitle: "Shop it on the Creality Official Store",
      url: "https://crealityofficialstore.sjv.io/c/6442236/2050362/25652?u=https%3A%2F%2Fstore.creality.com%2Fproducts%2Fender-3-v3-mega-3d-printer",
      /* Official white logo from creality.com (images/header/creality-logo-white.svg) on a dark tile */
      image: "assets/partners/creality-logo-white.svg",
      imageAlt: "Creality",
      imageTile: "dark"
    },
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
      title: "ARKA Super Glue",
      subtitle: "3D printing super glue",
      url: "https://link.amazon/B02BHwIcc",
      /* Official blue wordmark from arka-biotech.de (fileadmin/Bilder/startseite/ARKA_logo_blau.png) on a light tile */
      image: "assets/partners/arka-logo.png",
      imageAlt: "ARKA",
      imageTile: "light"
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
