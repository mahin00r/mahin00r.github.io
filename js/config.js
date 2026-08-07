/* ============================================================
   SITE CONFIG — this is the only file you need to edit to
   change the content of your portfolio. See README.md.
   ============================================================ */

const CONFIG = {
  // Your GitHub username — drives avatar, stats, projects and charts
  githubUsername: "mahin00r",

  name: "Mahinoor",

  // Lines cycled by the typing animation in the hero
  typingLines: [
    "Full-Stack Developer",
    "Machine Learning Enthusiast",
    "Building for the web",
    "Always learning, always shipping",
  ],

  // Paragraphs for the About section (plain HTML allowed)
  aboutParagraphs: [
    "Hello! I'm <strong>Mahinoor</strong>, a developer who loves building <strong>full-stack web applications</strong> and exploring <strong>machine learning</strong>.",
    "I work across the stack — from <strong>Next.js</strong> and <strong>Laravel</strong> apps to training models with <strong>PyTorch</strong>. Recently I built <a href='https://github.com/mahin00r/civic' target='_blank' rel='noopener'>ShebaMesh AI</a>, an emergency & mutual-aid copilot for Bangladesh, and a <a href='https://github.com/mahin00r/VAE-for-Hybrid-Language-Music-Clustering' target='_blank' rel='noopener'>VAE for unsupervised music clustering</a>.",
    "When I'm not coding, I'm probably reading about new AI research or planning the next project.",
  ],

  // Social links — icon can be: github, twitter, huggingface, linkedin, email
  // Add your LinkedIn/email here whenever you're ready.
  socials: [
    { icon: "github", label: "GitHub", url: "https://github.com/mahin00r" },
    { icon: "twitter", label: "X (Twitter)", url: "https://x.com/hi_mahinoor" },
    { icon: "huggingface", label: "Hugging Face", url: "https://huggingface.co/mahin00r" },
    // { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/YOUR_LINKEDIN/" },
    // { icon: "email", label: "Email", url: "mailto:YOUR_EMAIL@example.com" },
  ],

  // Skill groups — icon names come from https://skillicons.dev (see the full list there)
  skills: [
    {
      category: "// languages",
      items: ["python", "ts", "js", "php", "html", "css"],
    },
    {
      category: "// frameworks & libraries",
      items: ["nextjs", "react", "flask", "laravel", "tailwind", "pytorch"],
    },
    {
      category: "// tools & platforms",
      items: ["git", "github", "vscode", "mysql", "vercel", "figma"],
    },
  ],

  // Repos shown first with a "Featured" badge, in this order.
  featuredRepos: [
    "civic",
    "VAE-for-Hybrid-Language-Music-Clustering",
    "careerbuddy",
    "single_restaurant_management",
  ],

  // Maximum number of project cards (featured + most recently updated)
  maxProjects: 8,

  // Set true to hide forked repositories from the projects grid
  hideForks: true,

  // Text above the contact buttons
  contactLead:
    "My inbox is always open — whether it's a project idea, a collaboration, or just to say hi. I'll get back to you as soon as I can!",
};
