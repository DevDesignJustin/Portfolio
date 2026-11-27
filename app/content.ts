// Content for the V11 Dial portfolio.

export const EMAIL = "devdesignjustin@gmail.com";
export const GITHUB = "https://github.com/DevDesignJustin";

export type Build = {
  name: string;
  kind: string;
  status: string;
  stack: string;
  url: string;
  domain: string;
  img: string;
  alt: string;
  learn?: string;
};

export const builds: Build[] = [
  { name: "KPSAUSA", kind: "Client · nonprofit", status: "Live", stack: "Next.js, Stripe, Printful", url: "https://www.kpsausa.org/en", domain: "kpsausa.org", img: "/images/kpsausa.jpg", alt: "KPSAUSA homepage" },
  { name: "ChessMate", kind: "Product", status: "Early access", stack: "Next.js, Supabase, Stripe", url: "https://chessmate.pro", domain: "chessmate.pro", img: "/images/chessmate.jpg", alt: "ChessMate homepage" },
  { name: "Bin Clean", kind: "Client · local business", status: "Live", stack: "HTML, CSS, GSAP", url: "https://bincleaningfp.com", domain: "bincleaningfp.com", img: "/images/binclean.jpg", alt: "Bin Clean homepage" },
  { name: "LHS Chess Club", kind: "School club", status: "Live", stack: "Next.js, Sanity, Supabase", url: "https://lhs-chess-website.vercel.app/", domain: "lhs-chess-website.vercel.app", img: "/images/lhs-chess.jpg", alt: "LHS Chess Club homepage" },
  { name: "Mojito", kind: "Study", status: "Study", learn: "Learning GSAP: scroll timelines and text that reveals line by line.", stack: "React, GSAP", url: "https://mojito.kjustin.me", domain: "mojito.kjustin.me", img: "/images/mojito.jpg", alt: "Mojito Cocktails study" },
  { name: "Minimal Minis", kind: "Study", status: "Study", learn: "Small React tools: state, timers and tiny interactions.", stack: "React", url: "https://minimal-minis.kjustin.me", domain: "minimal-minis.kjustin.me", img: "/images/minimal-minis.jpg", alt: "Minimal Minis study" },
  { name: "Zentry", kind: "Study · rebuild", status: "Study", learn: "Taking apart an award-winning site to see how its scroll and hover motion works.", stack: "React, GSAP", url: "https://zentry.kjustin.me", domain: "zentry.kjustin.me", img: "/images/zentry.jpg", alt: "Zentry rebuild" },
  { name: "GTA VI", kind: "Study · rebuild", status: "Study", learn: "Rebuilding a trailer site to learn how to pace a long scroll story.", stack: "React, GSAP", url: "https://gtavi.kjustin.me", domain: "gtavi.kjustin.me", img: "/images/gtavi.jpg", alt: "GTA VI rebuild" },
];

export const studies = builds.filter((b) => b.learn);

export const lede = "I build websites, web apps, online stores and CMS sites for real people.";

// About paragraph: words light up as you scroll; photo chips sit inside the sentence.
export const about: Array<{ t: string } | { img: string; alt: string }> = [
  ..."I’m Justin, a high school student in New Jersey. I started in Scratch in 2019, and now I build full-stack sites for real people. Off the screen I ski every winter".split(" ").map((t) => ({ t })),
  { img: "/images/skiing.jpg", alt: "Skiing" },
  ..."and play para table tennis".split(" ").map((t) => ({ t })),
  { img: "/images/table-tennis.jpg", alt: "Playing table tennis" },
  ..."at ITTF events.".split(" ").map((t) => ({ t })),
];

export const numbers = [
  { value: "2019", label: "Started coding", text: "First projects in Scratch. Full-stack sites now." },
  { value: "04", label: "Live sites", text: "A nonprofit, a local business, a school club and my own product." },
  { value: "08", label: "Builds in total", text: "Four sites for real people and four studies in motion." },
];

export const services = [
  { l: "A/", h: "I design with an AI workflow: references, layouts and the look come together fast, so you see the site early while changes are still cheap.", pills: ["AI-assisted design", "Mobile layouts", "Components", "Motion"] },
  { l: "B/", h: "Then I build it with an AI coding workflow in Next.js and TypeScript, testing every change, with sign-in, payments or a CMS when you need them.", pills: ["Marketing sites", "Web apps with sign-in", "Stores with Stripe", "Sites you edit in Sanity"] },
  { l: "C/", h: "And I hand it over: your domain, your hosting, your code, with a walkthrough so you can edit it yourself.", pills: ["Hosting on Vercel", "Domain and email", "Editing walkthrough", "Changes after launch"] },
];

export const stack: Array<{ title: string; tools: Array<[string, string]> }> = [
  { title: "Front end", tools: [["Next.js", "KPSAUSA · ChessMate · LHS"], ["React", "Client sites and every study"], ["TypeScript", "KPSAUSA · ChessMate · LHS"], ["Tailwind", "Bin Clean"], ["HTML, CSS, JS", "Bin Clean, no framework"]] },
  { title: "Data and sign-in", tools: [["Supabase", "ChessMate · LHS"], ["PostgreSQL", "KPSAUSA"], ["Sanity", "LHS, edited by the officers"]] },
  { title: "Payments and email", tools: [["Stripe", "KPSAUSA · ChessMate"], ["Printful", "KPSAUSA merch"], ["Resend", "KPSAUSA · ChessMate"]] },
  { title: "Motion", tools: [["GSAP", "Bin Clean · LHS · every study"]] },
  { title: "Shipping", tools: [["Git and GitHub", "Every project"], ["Vercel", "LHS Chess Club"]] },
];
