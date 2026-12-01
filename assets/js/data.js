/* =====================================================================
   SITE CONTENT (fallback)
   ---------------------------------------------------------------------
   The site reads its content in this order:
     1. Google Sheet  -> if SHEET_URL below is filled in
     2. Excel file    -> portfolio-data.xlsx in the repo root
     3. This file     -> used if both of the above fail (e.g. offline)
   So normally you only edit portfolio-data.xlsx and upload it to GitHub.
   ===================================================================== */

const SHEET_URL = "https://docs.google.com/spreadsheets/d/1bBiYR2WD2ED9n-IzB0Z5gI__eTXi_dmKNkZ4TqwxvN8/edit"; // optional, e.g. "https://docs.google.com/spreadsheets/d/XXXXXXXX/edit"
const EXCEL_FILE = "portfolio-data.xlsx";

const DEFAULT_DATA = {
  /* ---------- Profile: one value per key ---------- */
  profile: {
    logo: "Mohd Saud",
    page_title: "Mohd Saud | Aspiring Cloud & DevOps Engineer",
    page_description: "Portfolio of Mohd Saud: a 2026 B.Tech CSE graduate moving into Cloud & DevOps, with projects built through AI pair-programming and AWS Solutions Architect – Associate preparation in progress.",
    greeting: "Hello, I'm",
    name_line1: "Mohd",
    name_line2: "Saud",
    hero_split: "Aspiring",
    // Animated role under hero_split: the last word goes on the white line
    hero_role: "Cloud/DevOps Engineer",
    hero_image: "assets/img/hero-profile.webp",
    about_image: "assets/img/about-profile.webp",
    resume: "assets/pdf/Mohd-Saud-Resume.pdf",

    about_title_highlight: "Cloud",
    about_title_rest: "Is My Passion",
    // Wrap words in **double stars** to make them purple and bold.
    about_text:
      "I'm a **B.Tech Computer Science** graduate (2026) moving into **Cloud & DevOps** after nearly four years as a Service Advisor at a Maruti Suzuki dealership, handling **customers and escalations**. I build my projects with **AI pair-programming** (Claude Code), from security research on my own Ola S1 scooter to a prayer-time home screen for our Android TV. I'm now preparing for **AWS** Solutions Architect – Associate.",

    projects_title: "I make Incredible",
    projects_highlight: "Projects",
    work_title_highlight: "My Work",
    work_title_rest: "Experience",
    services_title: "What I",
    services_highlight: "Offer",
    testimonials_title_highlight: "What They Say",
    testimonials_title_rest: "About Me",
    contact_title: "Contact Me",
    contact_text: "Open to entry-level IT, cloud and support roles. Let's talk!",

    email: "mosaud1997@icloud.com", // also the mail icon in the hero
    location: "Lucknow, Uttar Pradesh, India",

    // Social links: leave empty to hide. Shown in the hero and under "Social Media".
    linkedin: "https://www.linkedin.com/in/mohdsaud1",
    github: "https://github.com/MOHDSAUD888",
    x: "",
    instagram: "https://www.instagram.com/i__amsaudkhan/",
    facebook: "",
    youtube: "",
    tiktok: "",

    // "Write Me & We'll Talk" links: leave empty to hide (Email is always shown).
    whatsapp: "", // e.g. "https://wa.me/91XXXXXXXXXX"
    telegram: "",
    messenger: "",
  },

  /* ---------- Projects (numbered automatically: 01, 02, ...) ---------- */
  projects: [
    {
      category: "Security Research",
      title: "Ola S1 Scooter Dashboard:\nSecurity Research & Android App",
      stack: "Linux, Android, IPv6, gRPC, CAN bus, Java, Python, GitHub Actions",
      status: "Completed",
      image: "assets/img/ola-s1-banner.jpg",
      link: "https://github.com/MOHDSAUD888/OLA-S1Air-S1Pro-YouTube",
      visible: "yes",
    },
    {
      category: "Android TV",
      title: "Islamic TV\nLauncher",
      stack: "Android TV, Java, Android SDK, ADB",
      status: "In daily use",
      image: "https://raw.githubusercontent.com/MOHDSAUD888/islamic-tv-launcher/main/docs/screenshots/islamic-home.jpg",
      link: "https://github.com/MOHDSAUD888/islamic-tv-launcher",
      visible: "yes",
    },
    {
      category: "DevSecOps",
      title: "Secure Cloud\nDevSecOps Pipeline",
      stack: "AWS, Terraform, GitHub Actions, Docker, Trivy, ECR, EC2, CloudWatch",
      status: "In progress",
      image: "",
      link: "",
      visible: "no",
    },
    {
      category: "IaC",
      title: "AWS Infrastructure\nas Code",
      stack: "AWS, Terraform, S3, DynamoDB, IAM, VPC",
      status: "In progress",
      image: "",
      link: "",
      visible: "no",
    },
    {
      category: "Web",
      title: "Portfolio Website",
      stack: "HTML, CSS, JavaScript, Swiper JS, Anime JS, GitHub Pages",
      status: "Completed",
      image: "assets/img/portfolio-home.jpg",
      link: "https://github.com/MOHDSAUD888/Personal_Portfolio",
      visible: "yes",
    },
  ],

  /* ---------- Experience & Education (type decides the tab) ---------- */
  experience: [
    {
      type: "Experience",
      title: "Service Advisor",
      organization: "Oneup Motors India Pvt. Ltd. (Maruti Suzuki)",
      period: "Sep 2019 -\nMay 2023",
      description:
        "Managed customer service in a high-volume automotive workshop: coordinated with technicians, handled client communication and escalations, and managed service documentation and billing.",
      visible: "yes",
    },
    {
      type: "Education",
      title: "B.Tech\n(Computer Science)",
      organization: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
      period: "Class of\n2026",
      description:
        "Graduated in June 2026. Studied computer science fundamentals, programming and networking.",
      visible: "yes",
    },
    {
      type: "Education",
      title: "AWS Solutions\nArchitect – Associate",
      organization: "Certification (in progress) · GCP Skills Boost labs",
      period: "Ongoing",
      description:
        "Preparing for AWS SAA and practising on Google Cloud Skills Boost labs to strengthen cloud architecture skills.",
      visible: "yes",
    },
    {
      type: "Education",
      title: "Diploma\n(Automobile Engg.)",
      organization: "Integral University, Lucknow",
      period: "2018",
      description:
        "Studied automobile systems, which led to my Service Advisor role in the automotive industry.",
      visible: "yes",
    },
  ],

  /* ---------- What I Offer (cards that open with the arrow button) ---------- */
  services: [
    {
      title: "Cloud (Studying)",
      description: "AWS services and Terraform I'm studying for AWS Solutions Architect – Associate, plus Google Cloud Skills Boost labs.",
      subtitle: "Studying",
      items: "AWS EC2, S3, VPC, IAM, ECR, Route 53, Secrets Manager, CloudWatch, Terraform, Google Cloud",
      visible: "yes",
    },
    {
      title: "Linux & Networking",
      description: "Comfortable on the Linux command line, with networking and cloud security basics.",
      subtitle: "Skills",
      items: "Ubuntu, Bash Scripting, Linux Command Line, TCP/IP, IPv6, DNS, DHCP, HTTP/HTTPS, Subnetting, Routing Tables, Firewalls, Security Groups",
      visible: "yes",
    },
    {
      title: "Development Tools",
      description: "Tools I've used in my own projects, built with AI pair-programming (Claude Code).",
      subtitle: "Used in projects",
      items: "GitHub Actions, Docker, Trivy, Git, GitHub, GitHub Pages, Python (scripting level), PowerShell, Android ADB, HTML, CSS, JavaScript, VS Code, MySQL, VMware, VirtualBox, Kali Linux, Windows Server",
      visible: "yes",
    },
    {
      title: "Professional Skills",
      description: "Strengths from nearly four years of real customer-facing work in the automobile industry.",
      subtitle: "Strengths",
      items: "Customer Handling, Escalation Management, Team Coordination, Documentation, Billing, Communication, Working Under Pressure",
      visible: "yes",
    },
  ],

  /* ---------- Testimonials ----------
     Add ONLY real quotes from real people (manager, teacher, colleague).
     The section stays hidden until at least one is added. Example:
     { name: "Rahul Sharma", role: "Workshop Manager, Oneup Motors", rating: "5",
       text: "Saud handled ...", image: "assets/img/testimonial-1.png", visible: "yes" } */
  testimonials: [],
};
