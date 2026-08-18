export const socials = {
  instagram: 'https://www.instagram.com/mariamhmdoun/',
  tiktok: 'https://www.tiktok.com/@mariamhmdoun',
  youtube: 'https://www.youtube.com/@mariamhmdoun',
} as const;

/**
 * Keep general image paths here as well.
 *
 * IMPORTANT:
 * These paths match the filenames in /public/assets EXACTLY.
 */
export const mediaAssets = {
  aboutPhoto: '/assets/about-photo.jpg',
  contactPhoto: '/assets/contact-photo.jpg',
} as const;

export const navigation = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'services', labelKey: 'nav.services' },
  { id: 'numbers', labelKey: 'nav.numbers' },
  { id: 'packages', labelKey: 'nav.packages' },
  { id: 'contact', labelKey: 'nav.contact' },
] as const;

/**
 * Original high-resolution screenshots.
 *
 * Do NOT use:
 * instagram-analytics.png
 * tiktok-analytics.png
 * youtube-analytics.png
 *
 * Those are the old composited/extracted versions.
 *
 * The website now recreates those compositions using the original
 * screenshots below.
 */
export const platformSnapshots = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: socials.instagram,

    images: {
      profile: '/assets/instagram-profile.PNG',
      overview: '/assets/instagram-overview.jpg',
      audience: '/assets/instagram-audience.jpg',
    },
  },

  {
    id: 'tiktok',
    name: 'TikTok',
    url: socials.tiktok,

    images: {
      profile: '/assets/tiktok-profile.PNG',
      overview: '/assets/tiktok-overview.PNG',
      viewers: '/assets/tiktok-viewers.PNG',
      gender: '/assets/tiktok-gender.PNG',
      age: '/assets/tiktok-age.PNG',
    },
  },

  {
    id: 'youtube',
    name: 'YouTube',
    url: socials.youtube,

    images: {
      profile: '/assets/youtube-profile.PNG',
      topContent: '/assets/youtube-top-content.jpg',
      audience: '/assets/youtube-audience.PNG',
    },
  },
] as const;

// Keep headline audience metrics in one place for easy future updates.
export const analyticsMetrics = {
  instagram: {
    followers: '390K',
    views: '34,952,458',
    netFollowers: '+36,179',

    gender: {
      women: '83.8%',
      men: '16.2%',
    },

    age: {
      '13-17': '15.5%',
      '18-24': '37.9%',
      '25-34': '30.5%',
      '35-44': '9.8%',
      '45-54': '4.3%',
    },
  },

  tiktok: {
    followers: '217.7K',
    likes: '7.4M',
    postViews: '2.6M',
    profileViews: '15.8K',
    totalViewers: '1.9M',
    newViewers: '686.7K',

    gender: {
      female: '65%',
      male: '35%',
    },

    age: {
      '18-24': '42.1%',
      '25-34': '39.4%',
      '35-44': '10.2%',
      '45-54': '3.8%',
      '55+': '4.5%',
    },
  },

  youtube: {
    subscribers: '202,015',
    views: '43,120,103',

    gender: {
      female: '63.1%',
      male: '36.8%',
    },

    age: {
      '13-17': '10.3%',
      '18-24': '14.7%',
      '25-34': '35.9%',
      '35-44': '24.0%',
      '45-54': '10.8%',
      '55-64': '2.9%',
    },
  },
} as const;

export const packageData = [
  {
    number: 1,
    nameKey: 'packages.reelOnly',
    // price: '1500€',

    features: [
      {
        key: 'packages.feature.oneReelWithExtraStorytelling',
      },
    ],
  },

  {
    number: 2,
    nameKey: 'packages.essential',
    // price: '1900€',

    features: [
      {
        key: 'packages.feature.oneReel',
      },
      {
        key: 'packages.feature.threeStories',
      },
    ],
  },

  {
    number: 3,
    nameKey: 'packages.multiPlatform',
    // price: '2500€',

    features: [
      {
        key: 'packages.feature.oneReel',
      },
      {
        key: 'packages.feature.tiktokOrYoutube',
      },
      {
        key: 'packages.feature.threeStories',
      },
    ],
  },

  {
    number: 4,
    nameKey: '360°',
    // price: '3700€',

    features: [
      {
        key: 'packages.feature.oneReel',
      },
      {
        key: 'packages.feature.tiktok',
      },
      {
        key: 'packages.feature.youtube',
      },
      {
        key: 'packages.feature.threeStories',
      },
      {
        key: 'packages.feature.paidRights',
        emphasis: true,
      },
    ],
  },

  {
    number: 5,
    nameKey: 'packages.fullCampaign',
    // price: '5000€',

    features: [
      {
        key: 'packages.feature.twoReels',
      },
      {
        key: 'packages.feature.tiktok',
      },
      {
        key: 'packages.feature.youtube',
      },
      {
        key: 'packages.feature.sixStories',
      },
      {
        key: 'packages.feature.paidRights',
        emphasis: true,
      },
    ],
  },
] as const;

export type PackageItem = (typeof packageData)[number];
export type PlatformSnapshot = (typeof platformSnapshots)[number];