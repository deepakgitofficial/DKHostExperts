export const hostingProviders = [
  {
    id: 1,
    name: "Bluehost",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Bluehost_logo.svg",
    description: "Best web hosting for beginners and WordPress sites.",
    uptime: "99.98%",
    speed: "400ms",
    support: "24/7 Live Chat",
    price: "2.95",
    rating: 4.8,
    features: ["Free Domain for 1st Year", "Free SSL Certificate", "1-Click WordPress Install"],
    link: "https://bluehost.sjv.io/c/7060687/840619/11352",
    recommended: true
  },
  {
    id: 2,
    name: "Hostinger",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Hostinger_logo_2022.svg",
    description: "Affordable and fast hosting solutions for small businesses.",
    uptime: "99.99%",
    speed: "350ms",
    support: "24/7/365 Chat",
    price: "2.69",
    rating: 4.9,
    features: ["Free SSL", "Weekly Backups", "Free Migration"],
    link: "#ref=hostinger",
    recommended: false
  },
  {
    id: 3,
    name: "SiteGround",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/SiteGround_Logo_2020.svg",
    description: "Premium hosting with top-tier customer support.",
    uptime: "99.99%",
    speed: "450ms",
    support: "Phone, Chat & Tickets",
    price: "2.99",
    rating: 4.7,
    features: ["Free Email", "Daily Backups", "Managed WordPress"],
    link: "#ref=siteground",
    recommended: false
  },
  {
    id: 4,
    name: "A2 Hosting",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/52/A2_Hosting_logo.svg",
    description: "Turbo servers for blazing fast page load speeds.",
    uptime: "99.95%",
    speed: "285ms",
    support: "Guru Crew Support",
    price: "2.99",
    rating: 4.6,
    features: ["Turbo Servers", "Free Site Migration", "Anytime Money Back"],
    link: "#ref=a2hosting",
    recommended: false
  },
  {
    id: 4,
    name: "Bluehost shared hosting",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Bluehost_logo.svg",
    description: "Best web hosting for beginners and WordPress sites.",
    uptime: "99.98%",
    speed: "400ms",
    support: "24/7 Live Chat",
    price: "2.95",
    rating: 5,
    features: ["Free Domain for 1st Year", "Free SSL Certificate", "1-Click WordPress Install"],
    link: "https://bluehost.sjv.io/c/7060687/1949499/11352",
    recommended: true
  },

];

export const blogPosts = [
  {
    id: 1,
    title: "Best Hosting for Beginners in 2026",
    excerpt: "Discover the most user-friendly hosting providers to jumpstart your first website without technical hurdles.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600&h=400",
    date: "March 15, 2026"
  },
  {
    id: 2,
    title: "Bluehost vs Hostinger: Which is Better?",
    excerpt: "An in-depth comparison of two of the most popular affordable web hosts on the market right now.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=400",
    date: "March 10, 2026"
  },
  {
    id: 3,
    title: "How to Start a Website Step-by-Step",
    excerpt: "Our comprehensive guide to purchasing hosting, registering a domain, and launching your WordPress site.",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=600&h=400",
    date: "March 5, 2026"
  }
];

export const reviews = [
  {
    providerId: 1,
    pros: ["Excellent uptime", "Seamless WordPress integration", "Beginner friendly interface", "Free domain first year"],
    cons: ["Renewal rates are higher", "No automatic daily backups on cheapest plan"],
    fullReview: "Bluehost remains the standard for WordPress novices due to its highly integrated dashboard and one-click installs. Their customer support provides great onboarding sequences."
  },
  {
    providerId: 2,
    pros: ["Extremely affordable introductory prices", "Fast server speeds globally", "Excellent custom control panel (hPanel)"],
    cons: ["Live chat support can be slow at times", "No phone support"],
    fullReview: "Hostinger takes the crown for budget-friendly performance. The proprietary hPanel is arguably better than cPanel for beginners."
  }
];
