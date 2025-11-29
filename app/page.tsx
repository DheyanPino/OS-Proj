"use client";
import React, { useState } from "react";

// --- Type Definitions ---
// Define a type for our icon props to satisfy TypeScript
type IconProps = React.SVGProps<SVGSVGElement>;

interface Project {
  title: string;
  description: string;
  link: string;
  isExternal: boolean;
  icon: React.FC<IconProps>;
  color: string;
  tech: string[]; // Added tech field for integration into the portfolio
}

// --- Inline SVG Icons (Replacement for lucide-react) ---
const HomeIcon = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const User = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const Code = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);
const Menu = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);
const X = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const Coffee = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10 2v2" />
    <path d="M14 2v2" />
    <path d="M16 22H8c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h8c1.66 0 3 1.34 3 3v12c0 1.66-1.34 3-3 3z" />
    <path d="M19 7h-2" />
    <path d="M21 7h-2" />
    <path d="M19 11h-2" />
    <path d="M21 11h-2" />
  </svg>
);

// --- User-Specific Icons ---
const Cpu = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="5" width="14" height="14" rx="2" ry="2" />
    <path d="M9 9h6v6H9z" />
    <path d="M15 1v2" />
    <path d="M15 21v2" />
    <path d="M1 15h2" />
    <path d="M21 15h2" />
    <path d="M1 9h2" />
    <path d="M21 9h2" />
    <path d="M9 1v2" />
    <path d="M9 21v2" />
  </svg>
);

const ShoppingCart = (props: IconProps) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.028h2.64l.9 3.6-1.55 7.6-1.22 5.08h15.98" />
    <path d="m14 11 1.7-5.9H22" />
    <path d="M10 17H5" />
  </svg>
);

// --- Static Data ---
const NAV_ITEMS = [
  { name: "Home", icon: HomeIcon, slug: "hero" },
  { name: "About Me", icon: User, slug: "about" },
  { name: "Portfolio", icon: Code, slug: "portfolio" },
];

const PORTFOLIO_PROJECTS: Project[] = [
  {
    title: "FCFS Scheduling Fun Simulator",
    description:
      "An interactive, visual simulator for the First-Come, First-Served (FCFS) CPU scheduling algorithm. Features a dynamic Gantt chart and real-time metric calculations (TAT, WT).",
    link: "/projects/fcfs",
    isExternal: true,
    icon: Cpu,
    color: "bg-indigo-500",
    tech: ["Next", "OS Simulation", "Gantt Chart"],
  },
  {
    title: "Bisakol E-commerce Shop",
    description:
      "A fully deployed e-commerce storefront showcasing modern web development techniques. Features product browsing, state management for the shopping cart, and a responsive design.",
    link: "https://bisakolshop.vercel.app/",
    isExternal: true,
    icon: ShoppingCart,
    color: "bg-pink-500",
    tech: ["React", "Vercel", "E-commerce"],
  },
];

// --- Utility Components ---

const SkillsSection = ({
  icon: Icon,
  title,
  items,
  color,
}: {
  icon: React.FC<IconProps>;
  title: string;
  items: string[];
  color: string;
}) => (
  <div
    className={`p-6 ${color} rounded-3xl transform hover:scale-[1.03] transition duration-300 shadow-[6px_6px_0px_rgba(0,0,0,0.8)] border-4 border-black`}
  >
    <div className="flex items-center space-x-3 mb-4 text-black">
      <Icon className="w-8 h-8 stroke-4" />
      <h3 className="text-2xl font-extrabold">{title}</h3>
    </div>
    <ul className="space-y-2 text-lg text-black">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="text-xl mr-2">⭐</span> {item}
        </li>
      ))}
    </ul>
  </div>
);

// --- Project Card Component (Chunky Style) ---
const ProjectCard: React.FC<Project> = ({
  title,
  description,
  link,
  isExternal,
  icon: Icon,
  color,
  tech,
}) => (
  <a
    href={link}
    target={isExternal ? "_blank" : "_self"}
    rel={isExternal ? "noopener noreferrer" : undefined}
    className={`block ${color} p-6 rounded-3xl transition duration-300 transform shadow-[10px_10px_0px_rgba(0,0,0,0.8)] border-4 border-black 
        hover:shadow-[4px_4px_0px_rgba(0,0,0,0.8)] hover:translate-x-[6px] hover:translate-y-[6px]`}
  >
    <div className="flex items-center space-x-4 mb-4">
      <div className="p-3 bg-white border-4 border-black rounded-full shadow-[3px_3px_0px_rgba(0,0,0,0.8)]">
        <Icon className="w-8 h-8 text-black" />
      </div>
      <h3 className="text-3xl font-extrabold text-white leading-tight">
        {title}
      </h3>
    </div>
    <p className="text-white text-lg mb-4 opacity-90">{description}</p>
    <div className="flex flex-wrap gap-2 mt-4 mb-4">
      {tech.map((t, i) => (
        <span
          key={i}
          className="text-xs font-bold px-3 py-1 bg-white rounded-full border-2 border-black shadow-sm text-gray-800"
        >
          {t}
        </span>
      ))}
    </div>
    <div className="flex items-center text-white font-bold text-xl space-x-2">
      <span>View {isExternal ? "Live Site" : "Project"}</span>
      <svg
        className="w-5 h-5"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {isExternal ? (
          // External Link Icon (Wrapped in a fragment for valid JSX)
          <>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" x2="21" y1="14" y2="3" />
          </>
        ) : (
          // Internal Link Icon
          <polyline points="9 18 15 12 9 6" />
        )}
      </svg>
    </div>
  </a>
);

// --- Core Layout Components ---

const Header = ({
  activePage,
  setActivePage,
}: {
  activePage: string;
  setActivePage: (slug: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const navButtonClass = (slug: string) =>
    `px-4 py-2 font-extrabold text-lg rounded-full transition-all duration-200 shadow-[4px_4px_0px_rgba(0,0,0,0.8)] border-4 border-black ${
      activePage === slug
        ? "bg-red-500 text-white transform translate-x-1 translate-y-1 shadow-none"
        : "bg-yellow-400 hover:bg-yellow-300 text-indigo-800"
    }`;

  const scrollToSection = (slug: string) => {
    setIsOpen(false); // Close menu on click
    setActivePage(slug);
    requestAnimationFrame(() => {
      const element = document.getElementById(slug);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    // FIX: Increased z-index for sticky header priority
    <header className="sticky top-0 z-[100] bg-white p-4 border-b-4 border-black shadow-[0_4px_0px_rgba(0,0,0,0.8)]">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo/Name */}
        <h1
          className="text-3xl font-extrabold text-indigo-800 tracking-tighter cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          Dheyan's Portfolio
        </h1>
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-3">
          {NAV_ITEMS.map(({ name, slug, icon: Icon }) => (
            <button
              key={slug}
              className={navButtonClass(slug)}
              onClick={() => scrollToSection(slug)}
            >
              <div className="flex items-center space-x-2">
                <Icon className="w-5 h-5" />
                <span>{name}</span>
              </div>
            </button>
          ))}
        </nav>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-xl bg-pink-500 text-white shadow-[4px_4px_0px_rgba(0,0,0,0.8)] border-4 border-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile Menu Dropdown */}
      {/* IMPROVEMENT: Added transition for smoother open/close */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 transition-all duration-300 ease-in-out">
          {NAV_ITEMS.map(({ name, slug, icon: Icon }) => (
            <button
              key={slug}
              className={`w-full text-left ${navButtonClass(
                slug
              )} flex items-center space-x-2`}
              onClick={() => {
                scrollToSection(slug);
              }}
            >
              <Icon className="w-5 h-5" />
              <span>{name}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-indigo-800 text-white p-8 text-center border-t-4 border-black">
    <p className="text-lg font-semibold">
      Made with <span className="text-red-400">❤️</span> and a bucket of digital
      crayons by Dheyan &copy; 2025
    </p>
  </footer>
);

// --- Section Components ---

const HeroSection = ({
  scrollToSection,
}: {
  scrollToSection: (slug: string) => void;
}) => (
  <section
    id="hero"
    className="min-h-[70vh] flex items-center justify-center py-20 md:py-32 text-center bg-blue-200 border-b-4 border-black"
  >
    <div className="max-w-4xl mx-auto px-4">
      {/* Profile Picture */}
      <img
        src="/profile.jpg"
        alt="Dheyan's profile picture: a fun, cartoon style portrait"
        className="w-40 h-40 rounded-full object-cover mx-auto mb-10 border-8 border-black shadow-[10px_10px_0px_rgba(0,0,0,0.8)] ring-4 ring-white"
      />

      <h2 className="text-5xl md:text-7xl font-extrabold text-indigo-900 mb-6 drop-shadow-xl">
        Hi! I’m <span className="text-red-600">Dheyan</span>, a Frontend
        Fun-gineer!
      </h2>

      <p className="text-xl md:text-3xl font-semibold text-gray-700 mb-8">
        I bring joy to the web with colorful, responsive, and highly interactive
        user interfaces.
      </p>

      <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
        <button
          className="px-6 py-3 text-xl sm:text-2xl font-extrabold text-white bg-pink-500 rounded-3xl transition duration-300 transform hover:scale-105 shadow-[8px_8px_0px_rgba(0,0,0,0.9)] border-4 border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,0.9)] hover:translate-x-1 hover:translate-y-1"
          onClick={() => scrollToSection("portfolio")}
        >
          See My Colorful Work!
        </button>

        <a
          href="/dheyan-resume.pdf"
          download
          className="px-6 py-3 text-xl sm:text-2xl font-extrabold text-indigo-900 bg-green-400 rounded-3xl transition duration-300 transform hover:scale-105 shadow-[8px_8px_0px_rgba(0,0,0,0.9)] border-4 border-black hover:shadow-[4px_4px_0px_rgba(0,0,0,0.9)] hover:translate-x-1 hover:translate-y-1 flex items-center justify-center space-x-2"
        >
          <svg
            className="w-6 h-6 fill-current text-indigo-900"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
          </svg>
          <span>Download Resume</span>
        </a>
      </div>
      {/* --- End Button Container --- */}
      <div className="flex justify-center space-x-8">
        <Coffee className="w-12 h-12 text-orange-500 animate-bounce stroke-2" />
        <Code className="w-12 h-12 text-green-500 animate-spin-slow stroke-2" />
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="about" className="py-20 bg-yellow-100 border-b-4 border-black">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl md:text-5xl font-extrabold text-indigo-800 text-center mb-12 border-b-4 border-dashed border-black pb-4">
        ✏️ About Me: The Digital Artist ✏️
      </h2>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 text-xl text-gray-700 bg-white p-8 rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,0.8)] border-4 border-black">
          <p>
            I'm Dheyan, a developer who believes in the power of playful design.
            My background in creating engaging UIs means I don't just write
            code—I craft delightful user experiences. If an app isn't fun to
            use, I haven't done my job!
          </p>

          <p>
            I specialize in the frontend ecosystem but I'm truly passionate
            about modern tools like **React** and **Tailwind CSS**, allowing me
            to build lightning-fast, aesthetically pleasing interfaces quickly.
          </p>

          <p className="font-bold text-pink-600">
            Let's turn your next brilliant idea into a vibrant, clickable
            reality!
          </p>
        </div>

        <SkillsSection
          icon={Code}
          title="My Frontend Toolkit"
          items={[
            "React (Functional components & hooks)",
            "Tailwind CSS (The fastest way to style)",
            "TypeScript (For robust code)",
            "Responsive Design (Mobile first and cartoon second!)",
          ]}
          color="bg-green-300"
        />
      </div>
    </div>
  </section>
);

const PortfolioSection = () => (
  <section id="portfolio" className="py-20 bg-pink-100 border-b-4 border-black">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-4xl md:text-5xl font-extrabold text-red-700 text-center mb-12 border-b-4 border-dashed border-black pb-4">
        ✨ My Featured Masterpieces ✨
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {PORTFOLIO_PROJECTS.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-xl font-semibold text-gray-700 p-4 bg-white inline-block rounded-xl border-4 border-dashed border-gray-400">
          Want to collaborate? Let's turn your static ideas into dynamic digital
          art!
        </p>
      </div>
    </div>
  </section>
);

// --- Main App Component ---
const Home = () => {
  const [activePage, setActivePage] = useState("hero");

  const scrollToSection = (slug: string) => {
    setActivePage(slug);
    const element = document.getElementById(slug);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased">
      {/* Custom Styles for cartoon effect and animations */}
      <style>{`
        /* Custom animation for a slight wiggle effect */
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-1deg); }
          75% { transform: rotate(1deg); }
        }
        .animate-wiggle {
          animation: wiggle 0.3s ease-in-out infinite;
        }

        /* Custom animation for slower spin */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin 5s linear infinite;
        }
      `}</style>
      <Header activePage={activePage} setActivePage={scrollToSection} />

      <main>
        <HeroSection scrollToSection={scrollToSection} />
        <AboutSection />
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
