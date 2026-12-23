import { ArrowLeft } from "lucide-react";
import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    eyebrow: "Project 0",
    title: "Becoming Friends with Your Camera",
    description: "Perspective, focal length, zoom, and center of projection exercises.",
    tech: ["Computer Vision", "Camera Perspective"],
    to: "/proj0"
  },
  {
    eyebrow: "Project 1",
    title: "Images of the Russian Empire: Colorizing the Prokudin-Gorskii Photo Collection",
    description: "Single-scale alignment, image pyramids, and failure analysis.",
    tech: ["Computer Vision", "Multi-scale Processing"],
    to: "/proj1"
  },
  {
    eyebrow: "Project 2",
    title: "Fun with Filters and Frequencies",
    description: "Filters and edges, unsharp masking, hybrid images, and multiresolution blending.",
    tech: ["Computer Vision", "Convolution", "Frequencies", "Blending"],
    to: "/proj2"
  },
  {
    eyebrow: "Project 3 · Parts A & B",
    title: "Fun with Flow Models",
    description: "Pretrained flow sampling, image editing, visual anagrams, and MNIST flow matching.",
    tech: ["Computer Vision", "Flow Models"],
    to: "/proj3"
  },
  {
    eyebrow: "Project 4 · Parts A & B",
    title: "Image Warping and Mosaicing",
    description: "Image alignment, perspective warping, mosaics, feature matching, and autostitching.",
    tech: ["Computer Vision", "Image Mosaics"],
    to: "/proj4-part-a"
  },
  {
    eyebrow: "Final Project",
    title: "Berkeley in ASCII",
    description: "An interactive UC Berkeley campus walkthrough and Wheeler Hall interior rendered in colored ASCII, with schedule-driven crowds, GOES-18 weather, and a Professor Pokédex.",
    tech: ["Computer Vision", "LiDAR", "ASCII Rendering", "GOES-18 Weather"],
    to: "/final-project"
  }
];

const CVProjects = () => (
  <main className="relative min-h-screen bg-[#f8f8f8] text-slate-800">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <a href="https://devansh-ojha.github.io/" className="inline-flex items-center gap-2 text-sm font-light text-slate-600 hover:text-blue-600 transition-colors mb-10">
        <ArrowLeft size={16} /> Back to portfolio
      </a>
      <header className="mb-10 pb-6 border-b border-slate-200">
        <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-blue-600 mb-4">Computer Vision</p>
        <h1 className="mt-2 text-[clamp(2.25rem,4vw,4.5rem)] font-light leading-[1.0] tracking-[-0.05em] text-slate-800">
          Computer Vision Projects
        </h1>
        <p className="mt-4 text-slate-600 font-light text-lg max-w-2xl">
          Selected experiments and builds in visual understanding.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => <ProjectCard key={project.to} {...project} />)}
      </div>
    </div>
  </main>
);

export default CVProjects;
