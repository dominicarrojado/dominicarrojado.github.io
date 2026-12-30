import SvgDonate from '../components/svgDonate';
import SvgLinkedIn from '../components/svgLinkedIn';
import SvgGitHub from '../components/svgGitHub';
import SvgEnvelope from '../components/svgEnvelope';
import SvgYouTube from '../components/svgYouTube';
import {
  ExternalUrl,
  GoogleAdSenseUnit,
  GoogleAdSenseUnitFormat,
  GoogleAdSenseUnitLayout,
  Project,
  Quote,
  Route,
  Social,
  SocialName,
  Testimonial,
  TooltipPlacement,
} from './types';

export const SITE_NAME = 'Dominic Arrojado';
export const MAIN_TITLE = 'Dominic Arrojado';
export const MAIN_DESC =
  'My name is Dominic Arrojado. I write tech blogs and create videos to share my knowledge and learnings from my web development experiences.';
export const MAIN_AUTHOR = 'Dominic Arrojado';
export const MAIN_URL = 'https://dominicarrojado.com';
export const PERSONAL_EMAIL = 'dominicarrojado@gmail.com';
export const PRIVACY_EMAIL = 'privacy@dominicarrojado.com';
export const DISCLAIMER_EMAIL = 'disclaimer@dominicarrojado.com';
export const ROUTES = Object.values(Route);
export const ROUTES_LENGTH = ROUTES.length;
export const SCROLL_DOWN_DURATION = 1500;
export const POSTS_PER_PAGE = 4;
export const META_IMAGE = `${MAIN_URL}/images/pages/guides-tips-and-tricks-to-web-development.png`;
export const META_IMAGE_WIDTH = 2400;
export const META_IMAGE_HEIGHT = 1254;
export const META_IMAGE_ALT =
  'Dominic Arrojado | Guides, Tips and Tricks to Web Development';
export const META_IMAGE_TYPE = 'image/png';

export const API_URL = 'https://api.dominicarrojado.com';

// preloaded fonts: only weights used above the fold, others load on demand via @font-face
export const FONTS = ['Roboto-Light', 'Roboto-Regular'];

export const SCREEN_LG = 1024;

export const MAIN_ELEMENT_ID = 'main';

export const GOOGLE_ADSENSE_CLIENT_ID = 'ca-pub-3632473845121107';
export const GOOGLE_ADSENSE_UNITS = Object.values(GoogleAdSenseUnit);
export const GOOGLE_ADSENSE_UNITS_LENGTH = GOOGLE_ADSENSE_UNITS.length;
export const GOOGLE_ADSENSE_UNIT_FORMATS = Object.values(
  GoogleAdSenseUnitFormat
);
export const GOOGLE_ADSENSE_UNIT_FORMATS_LENGTH =
  GOOGLE_ADSENSE_UNIT_FORMATS.length;
export const GOOGLE_ADSENSE_UNIT_LAYOUTS = Object.values(
  GoogleAdSenseUnitLayout
);
export const GOOGLE_ADSENSE_UNIT_LAYOUTS_LENGTH =
  GOOGLE_ADSENSE_UNIT_LAYOUTS.length;

export const PROJECTS: Array<Project> = [
  {
    title: 'Travel Domination',
    id: 'travel-domination',
    description:
      "A travel blog with insightful travel guides and itineraries written by OpenAI's Generative model.",
    links: [
      {
        title: 'View Blog',
        url: 'https://travel-domination.vercel.app/',
      },
    ],
    imageUrl: '/images/projects/travel-domination-web-app.png',
    imageWidth: 1728,
    imageHeight: 1080,
    gifUrl: '/images/projects/travel-domination-web-app.gif',
  },
  {
    title: '🇸🇬 SG Alerts',
    id: 'sg-alerts',
    description:
      'A free notification service with over 15,000 subscribers and over 20 topics to choose from. It sends Telegram or email notifications when there are new updates from the respective topic.',
    links: [
      {
        title: 'View 🇸🇬 SG Alerts',
        url: '/sg-alerts/',
      },
      {
        title: 'View 🇵🇭 PH Alerts',
        url: '/ph-alerts/',
      },
    ],
    imageUrl: '/images/projects/sg-alerts.png',
    imageWidth: 1728,
    imageHeight: 1080,
    gifUrl: '/images/projects/sg-alerts.gif',
    isBest: true,
  },
  {
    title: 'PropertyGuru Finance Digital Mortgage Application',
    id: 'pg-finance-digital-mortgage-application',
    description:
      'Allows customers to self-serve and complete the bank application via a guided step-by-step form, upload any supporting documents and provide signatures digitally.',
    links: [
      {
        title: 'View Web App',
        url: 'https://pg-finance-digital-mortgage-application.dominicarrojado.com/#/home',
      },
    ],
    imageUrl:
      '/images/projects/propertyguru-finance-digital-mortgage-application-web-app.png',
    imageWidth: 1814,
    imageHeight: 1133,
    gifUrl:
      '/images/projects/propertyguru-finance-digital-mortgage-application-web-app.gif',
  },
  {
    title: 'THX Spatial Audio',
    id: 'thx-spatial-audio',
    description:
      'Web-based desktop application that delivers advanced 7.1 surround sound with pinpoint positional accuracy to make your game come alive.',
    links: [
      {
        title: 'Download App',
        url: 'https://www.razer.com/thx-spatial-audio',
      },
    ],
    imageUrl: '/images/projects/thx-spatial-audio-web-app.png',
    imageWidth: 1004,
    imageHeight: 725,
    gifUrl: '/images/projects/thx-spatial-audio-web-app.gif',
  },
  {
    title: 'Razer Training Mode: Virus Edition',
    id: 'razer-training-mode-virus-edition',
    description:
      'Whack-a-mole mini-game where you whack viruses instead of moles.',
    links: [
      {
        title: 'Play Game',
        url: '/mouse-accuracy-game/',
      },
    ],
    imageUrl: '/images/projects/razer-training-mode-virus-edition-app.png',
    imageWidth: 1280,
    imageHeight: 720,
    gifUrl: '/images/projects/razer-training-mode-virus-edition-app.gif',
  },
  {
    title: 'Razer Chroma Studio Web',
    id: 'razer-chroma-studio-web',
    description:
      'A module of Razer Synapse recreated on the web that allows you to create various lighting effects and synchronize across multiple devices, while allowing you to follow the exact placement of your devices on your desktop.',
    links: [
      {
        title: 'View Web App',
        url: 'https://razer-chroma-studio-web.dominicarrojado.com/',
      },
    ],
    imageUrl: '/images/projects/razer-chroma-studio-web-app.png',
    imageWidth: 1920,
    imageHeight: 1039,
    gifUrl: '/images/projects/razer-chroma-studio-web-app.gif',
    isBest: true,
  },
  {
    title: 'Razer Streamer Companion App',
    id: 'razer-streamer-companion-app',
    description:
      'Web-based desktop application where you can create unique audience interactions with supported Razer hardware.',
    links: [
      {
        title: 'Download App',
        url: 'https://www.razer.com/streamer-companion-app/',
      },
    ],
    imageUrl: '/images/projects/razer-streamer-companion-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/razer-streamer-companion-web-app.gif',
  },
  {
    title: 'Razer 7.1 Surround Sound',
    id: 'razer-7-1-surround-sound',
    description:
      'Web-based desktop application for superior positional audio and a lifelike gaming experience.',
    links: [
      {
        title: 'Download App',
        url: 'https://www.razer.com/7.1-surround-sound/',
      },
    ],
    imageUrl: '/images/projects/razer-7.1-surround-sound-web-app.png',
    imageWidth: 600,
    imageHeight: 568,
    gifUrl: '/images/projects/razer-7.1-surround-sound-web-app.gif',
  },
  {
    title: 'Razer Developer Portal',
    id: 'razer-developer-portal',
    description:
      'A portal for third-party developers to manage their projects that uses Razer ID API.',
    links: [
      {
        title: 'View Web App',
        url: 'https://razer-developer-portal.dominicarrojado.com/',
      },
    ],
    imageUrl: '/images/projects/razer-developer-portal-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/razer-developer-portal-web-app.gif',
  },
  {
    title: 'Razer ID',
    id: 'razer-id',
    description:
      'Profile management and authentication service tool for all Razer services. Built for web, desktop and mobile.',
    links: [
      {
        title: 'View Web App',
        url: 'https://razer-id.dominicarrojado.com/',
      },
    ],
    imageUrl: '/images/projects/razer-id-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/razer-id-web-app.gif',
  },
  {
    title: 'Qwerk',
    id: 'qwerk',
    description:
      'Project management + chat tool for productivity. It has notes and a timer feature as well.',
    links: [
      {
        title: 'View Web App',
        url: 'https://qwerk.sandbox.galaxycloud.app/join-team',
      },
      {
        title: 'View Website',
        url: '/qwerk-website/',
      },
    ],
    imageUrl: '/images/projects/qwerk-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/qwerk-web-app.gif',
    isBest: true,
  },
  {
    title: 'Maybank: FC Barcelona',
    id: 'maybank-fc-barcelona',
    description:
      "Website for Maybank to introduce its FC Barcelona Visa Signature Card. Maybank is one of the world's most valuable bank brands.",
    links: [
      {
        title: 'View Website',
        url: '/maybank-fc-barcelona-website/',
      },
    ],
    imageUrl: '/images/projects/maybank-fc-barcelona-website.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/maybank-fc-barcelona-website.gif',
  },
  {
    title: 'Food Republic: Capsule Surprise',
    id: 'food-republic-capsule-surprise',
    description:
      "A classic game for Food Republic's Wisma Atria reopening. Food Republic is a food court chain run by the BreadTalk Group based in Singapore.",
    links: [
      {
        title: 'View Web App',
        url: 'https://food-republic-capsule-surprise.sandbox.galaxycloud.app',
      },
    ],
    imageUrl: '/images/projects/food-republic-capsule-surprise-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/food-republic-capsule-surprise-web-app.gif',
  },
  {
    title: "Aptamil: Build Your Baby's Foundation to be One Step Ahead",
    id: 'aptamil-build-your-baby-s-foundation-to-be-one-step-ahead',
    description:
      'Campaign for Aptamil to promote the 2 key pillars of foundation: natural defences and brain development.',
    links: [
      {
        title: 'View Web App',
        url: '/aptamil-build-your-babys-foundation-to-be-one-step-ahead-app/',
      },
    ],
    imageUrl:
      '/images/projects/aptamil-build-your-babys-foundation-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/aptamil-build-your-babys-foundation-web-app.gif',
  },
  {
    title: 'Kronenbourg 1664',
    id: 'kronenbourg-1664',
    description:
      'Website for the most sold French beer in the world and the market leader for high-end premium beers.',
    links: [
      {
        title: 'View Website',
        url: '/kronenbourg-website/',
      },
    ],
    imageUrl: '/images/projects/kronenbourg-website.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/kronenbourg-website.gif',
  },
  {
    title: 'Singtel: Data x Infinity',
    id: 'singtel-data-x-infinity',
    description:
      "Web app for Singtel's event promoting new mobile data add-on. Singtel is one of the four major telcos operating in  Singapore",
    links: [
      {
        title: 'View Web App',
        url: '/singtel-data-x-infinity-event-app/',
      },
      {
        title: 'View Slideshow',
        url: '/singtel-data-x-infinity-event-slideshow/',
      },
    ],
    imageUrl: '/images/projects/singtel-data-x-infinity-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/singtel-data-x-infinity-web-app.gif',
  },
  {
    title: 'CNB: Anti Drug Abuse Campaign',
    id: 'cnb-anti-drug-abuse-campaign',
    description:
      'Campaign that aims to raise awareness and support for the anti-drug cause in Singapore.',
    links: [
      {
        title: 'View Web App',
        url: '/cnb-anti-drug-abuse-campaign-app/',
      },
      {
        title: 'View Slideshow',
        url: '/cnb-anti-drug-abuse-campaign-slideshow/',
      },
    ],
    imageUrl: '/images/projects/cnb-anti-drug-abuse-campaign-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/cnb-anti-drug-abuse-campaign-web-app.gif',
  },
  {
    title: 'Hashtag Interactive',
    id: 'hashtag-interactive',
    description:
      'Website for a boutique digital marketing agency that is optimized for a digital-centric world.',
    links: [
      {
        title: 'View Website',
        url: '/hashtag-interactive-website/',
      },
    ],
    imageUrl: '/images/projects/hashtag-interactive-website.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/hashtag-interactive-website.gif',
  },
  {
    title: 'To My Valentine',
    id: 'to-my-valentine',
    description:
      "Valentine's day card app that lets you send cute e-cards to your special someone.",
    links: [
      {
        title: 'View Web App',
        url: '/hashtag-interactive-valentines-day-card-app/',
      },
    ],
    imageUrl:
      '/images/projects/hashtag-interactive-to-my-valentine-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/hashtag-interactive-to-my-valentine-web-app.gif',
  },
  {
    title: 'Holly Jolly Memory Game',
    id: 'holly-jolly-memory-game',
    description:
      'Simon-inspired memory game for Christmas by Hashtag Interactive.',
    links: [
      {
        title: 'Play Game',
        url: '/hashtag-interactive-christmas-game/',
      },
    ],
    imageUrl:
      '/images/projects/hashtag-interactive-holly-jolly-memory-game-web-app.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl:
      '/images/projects/hashtag-interactive-holly-jolly-memory-game-web-app.gif',
  },
  {
    title: 'Welcome to Hashtag!',
    id: 'welcome-to-hashtag',
    description:
      'HTML email template to welcome new Hashtag Interactive clients.',
    links: [
      {
        title: 'View Email Template',
        url: '/hashtag-interactive-welcome-edm/',
      },
    ],
    imageUrl: '/images/projects/hashtag-interactive-welcome-email-template.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/hashtag-interactive-welcome-email-template.gif',
  },
  {
    title: 'M1 Email Templates',
    id: 'm1-email-templates',
    description:
      'HTML email templates for M1, one of the four major telcos operating in  Singapore.',
    links: [
      {
        title: 'View Data Passport I',
        url: '/m1-data-passport-edm/',
      },
      {
        title: 'View Data Passport II',
        url: '/m1-data-passport-2-edm/',
      },
      {
        title: 'View Data Passport III',
        url: '/m1-data-passport-3-edm/',
      },
      {
        title: 'View Data Passport IV',
        url: '/m1-data-passport-4-edm/',
      },
    ],
    imageUrl: '/images/projects/m1-email-template.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/m1-email-template.gif',
  },
  {
    title: 'AXA Email Templates',
    id: 'axa-email-templates',
    description:
      "HTML email templates for AXA, one of the world's leading insurance companies.",
    links: [
      {
        title: 'View Smart Travel I',
        url: '/axa-smart-travel-edm/',
      },
      {
        title: 'View Smart Travel II',
        url: '/axa-smart-travel-2-edm/',
      },
      {
        title: "View Mother's Day",
        url: '/axa-mothers-day-edm/',
      },
      {
        title: 'View Shield',
        url: '/axa-shield-edm/',
      },
      {
        title: 'View SmartHome',
        url: '/axa-smart-home-edm/',
      },
      {
        title: 'View Singtel Partnership',
        url: '/axa-singtel-edm/',
      },
      {
        title: 'View September Promo',
        url: '/axa-september-promo-edm/',
      },
    ],
    imageUrl: '/images/projects/axa-email-template.png',
    imageWidth: 1440,
    imageHeight: 900,
    gifUrl: '/images/projects/axa-email-template.gif',
  },
];
export const BEST_PROJECTS = PROJECTS.filter(({ isBest }) => isBest);

export const SOCIAL_LINKS: Array<Social> = [
  {
    name: SocialName.DONATE,
    title: 'Show your support and donate!',
    subtitle: 'Donate',
    url: `${Route.DONATE}/`,
    icon: SvgDonate,
  },
  {
    name: SocialName.YOUTUBE,
    title: 'Watch my tech videos!',
    subtitle: 'YouTube',
    url: ExternalUrl.PERSONAL_YOUTUBE,
    icon: SvgYouTube,
  },
  {
    name: SocialName.LINKEDIN,
    title: "Let's connect on LinkedIn!",
    subtitle: 'LinkedIn',
    url: ExternalUrl.PERSONAL_LINKEDIN,
    icon: SvgLinkedIn,
  },
  {
    name: SocialName.GITHUB,
    title: 'Follow me on GitHub!',
    subtitle: 'GitHub',
    url: ExternalUrl.PERSONAL_GITHUB,
    icon: SvgGitHub,
  },
  {
    name: SocialName.EMAIL,
    title: 'Email me!',
    subtitle: 'Email',
    url: `mailto:${PERSONAL_EMAIL}`,
    icon: SvgEnvelope,
  },
];
export const SOCIAL_LINKS_LENGTH = SOCIAL_LINKS.length;

export const TESTIMONIALS_SUCCESS_SWIPE_DIFF = 40;
export const TESTIMONIALS: Array<Testimonial> = [
  {
    name: 'Manav Kamboj',
    jobTitle: 'Chief Technology Officer',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'Dom has been a great and consistent performer with the team for years. He has lead multiple front-end initiatives that have reduced day-to-day work for other team members. He has displayed great ownership in delivering multiple projects. He is known for his positive can-do attitude, maintaining high code quality, quickness with code reviews and collaboration with stakeholders.',
  },
  {
    name: 'Vinay Ashok',
    jobTitle: 'Head of Engineering',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      "Dom's technical leadership has been the driving force behind numerous successful initiatives. His commitment to excellence is reflected in everything he does. He has earned the respect of his colleagues and stakeholders with his dedication to quality and user experience.",
  },
  {
    name: 'Janice Lim',
    jobTitle: 'Head of Product',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      "Having worked with many teams of engineers, very rarely do I encounter engineers like Dom who demonstrate the perfect blend of skills, creativity, and initiative. I'm extremely fortunate to have such an engineer on the team. It has not only made my job easier, but we've also ended up with better end products - seamless collaboration, great exchange of ideas, quick and precise execution.",
  },
  {
    name: 'Vishnu Vennavaram',
    jobTitle: 'Senior Engineering Manager',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      "Your dedication to sharing info and keeping projects on track is truly appreciated! It's clear why everyone speaks so highly of you - you handle everything with such grace and clarity.",
  },
  {
    name: 'Shivam Mishra',
    jobTitle: 'Senior Technical Program Manager',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'I wanted to take some time out to emphasize how wonderful it has been to work with you. I only write such notes when I am super impressed with someone. Your thoroughness, ownership skills, clarity and delivery commitment has been top notch. Your proactive approach has been a key to successful delivery of multiple projects.',
  },
  {
    name: 'Soo Ling Tee',
    jobTitle: 'Senior Developer',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote: "You're one of the best tech leads I've ever worked with.",
  },
  {
    name: 'Hanric Wong',
    jobTitle: 'Engineering Manager',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'Thanks for always owning project delivery and addressing any dependencies when needed. You always pay great attention to detail and proactively fix issues and improve code quality when necessary. Keep up the great work!',
  },
  {
    name: 'Rangana Chandrasena',
    jobTitle: 'Senior Manager of Creative',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'Dom is fast and responsive for designer requests and super flexible for refinements. His attention to detail and work quality is solid. This helped a lot to build flawless products and features at a great speed. I work with him a lot and found it really easy to collaborate for pixel perfect designs.',
  },
  {
    name: 'Lucie Liew',
    jobTitle: 'Design Lead',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'Dom is knowledgeable, driven, sharp and humble. I admire the passion he has for his craft and willingness to share knowledge. Some examples are, giving good UX suggestions and sharing useful knowledge with the team. We worked together closely for the development of financial tools and the collaboration was seamless and smooth.',
  },
  {
    name: 'Lakshmi Bhandaram',
    jobTitle: 'Senior Product Manager',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      "Dom upholds exceptionally high standards in streamlining front-end development. He demonstrated remarkable attention to detail and efficiency. He is undoubtedly an asset to any project or team. I'm looking forward to more successful collaboration in the years ahead.",
  },
  {
    name: 'Abhina Sathyan',
    jobTitle: 'Senior Software Engineer',
    companyName: 'PropertyGuru Pte. Ltd.',
    quote:
      'Dominic has been a great colleague to work with. He is very much detail-oriented and is fast in execution of tasks. He helps a lot with code reviews and provides useful tips and suggestions. He is very proactive and always ready to help. I really appreciate his sharing sessions. He is also very knowledgeable and is always eager to learn more.',
  },
  {
    name: 'Hongzheng Liao (Jansen)',
    jobTitle: 'Director (Software)',
    companyName: 'Razer Inc.',
    quote:
      "It is every manager's dream to have an engineer like Dominic in the team. He is self-driven, confident, proactive and smart. He has brought great value to the team by consistently building and delivering software solutions in time and with great quality. He would always be an indispensable asset to any team he works for in the future and has my highest recommendation.",
  },
  {
    name: 'Gary Lim',
    jobTitle: 'Senior UX Designer',
    companyName: 'Razer Inc.',
    quote:
      "Not often do you find an engineer with an eye for design details, and Dominic happens to be one of them. I enjoyed working with him on some projects with complex UI (User Interface) design. Whenever he delivers, it's always a joy to see my design come alive as I intended. Any designer would be lucky to have Dominic working on his/her design.",
  },
  {
    name: 'Hao Long Chiang (Zack)',
    jobTitle: 'Senior Product Developer',
    companyName: 'Razer Inc.',
    quote:
      "He's a really good software engineer. His analytical skill is really very good, he can solve difficult business problems by recommending technical solutions while looking at the business case and discussing with the stakeholders.",
  },
  {
    name: 'Gertrude Mendoza-Banaag',
    jobTitle: 'Senior Software Engineer',
    companyName: 'Razer Inc.',
    quote:
      "I had the pleasure of working with Dominic and he consistently demonstrated a high level of proficiency in front-end development and was able to deliver high-quality work on time and with attention to detail. What stood out to me the most was Dominic's ability to think creatively and proactively offer solutions to complex problems.",
  },
  {
    name: 'Jixiang Li',
    jobTitle: 'Software Engineer',
    companyName: 'Razer Inc.',
    quote:
      'Dominic is a very good colleague to work with. He has excellent engineering and programming skills and I learned a lot from him when doing the same project together. He is also a kind and patient person. I am glad to have worked with him before.',
  },
  {
    name: 'Vincent Chin',
    jobTitle: 'Managing Partner',
    companyName: 'Hashtag Interactive Pte. Ltd.',
    quote:
      'Dominic has consistently shown a great aptitude for programming and continuously worked on advancing his knowledge in the field whilst performing his day-to-day functions; A self-learner, he was responsible and instrumental in many successful web and app development projects.',
  },
];
export const TESTIMONIALS_LENGTH = TESTIMONIALS.length;

export const QUOTES_INTERVAL = 6000;
export const QUOTES: Array<Quote> = [
  {
    quote: 'If there is no struggle, there is no progress.',
    author: 'Frederick Douglass',
  },
  {
    quote:
      "It's okay to figure out murder mysteries, but you shouldn't need to figure out code. You should be able to read it.",
    author: 'Steve McConnell',
  },
  {
    quote:
      "If you can't explain it simply, you don't understand it well enough.",
    author: 'Albert Einstein',
  },
  {
    quote: 'The secret of getting ahead is getting started.',
    author: 'Mark Twain',
  },
];
export const QUOTES_LENGTH = QUOTES.length;

export const MENU_ITEMS = [
  {
    path: Route.HOME,
    title: 'Home',
  },
  {
    path: Route.ABOUT,
    title: 'About Me',
  },
  {
    path: Route.PROJECTS,
    title: 'Projects',
  },
  {
    path: Route.POSTS,
    title: 'Blog',
  },
];
export const MENU_ITEMS_LENGTH = MENU_ITEMS.length;

export const PAGINATION_MAX_LENGTH = 7; // must be odd

export const MODAL_TRANSITION_PROPS = {
  enter: 'ease-out duration-300',
  enterFrom: 'opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95',
  enterTo: 'opacity-100 translate-y-0 sm:scale-100',
  leave: 'ease-in duration-200',
  leaveFrom: 'opacity-100 translate-y-0 sm:scale-100',
  leaveTo: 'opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95',
};

export const TOOLTIP_PLACEMENTS = Object.values(TooltipPlacement);
export const TOOLTIP_PLACEMENTS_LENGTH = TOOLTIP_PLACEMENTS.length;

export const SCROLLBAR_WIDTH_CSS_VAR = '--scrollbar-width';
