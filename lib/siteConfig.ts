export const siteConfig = {
  name: "Duke Fredrick Attah",
  shortName: "Duke",
  role: "DevOps Engineer",
  roleLong: "DevOps Engineer & Software Developer",
  location: "Lagos, Nigeria",
  email: "dukechris69@gmail.com",
  phone: "07072297021",
  phoneIntl: "+234 707 229 7021",
  phoneHref: "tel:+2347072297021",
  whatsapp: "08101482545",
  whatsappIntl: "+234 810 148 2545",
  whatsappHref: "https://wa.me/2348101482545",
  github: "https://github.com/VeilInsipred",
  githubUser: "VeilInsipred",
  linkedin: "https://www.linkedin.com/in/duke-attah-56b34635a/",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://duke-portfolio.vercel.app",
  resumePage: "/resume",
  resumePdf: "/resume/Duke-Fredrick-Attah-Resume.pdf",
  headline: "I build pipelines that ship, and cloud systems that stay up.",
  bio: "DevOps Engineer and Cloud & DevOps Lead with 1.5+ years of experience turning manual deployments into automated, observable and reliable systems. I work across AWS, Docker, Kubernetes, Terraform and CI/CD — and I still love building the product at the end of the pipeline.",
  availability: "Open to DevOps & Cloud roles",
  nav: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Process", href: "/#process" },
    { label: "Experience", href: "/#experience" },
    { label: "Blog", href: "/#blog" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;

export function absoluteUrl(path = "") {
  return `${siteConfig.siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
