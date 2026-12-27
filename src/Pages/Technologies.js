import React from "react";

const coreSoftware = [
  {
    code: "My",
    name: "Autodesk Maya",
    role: "3D Modeling, UV Unwrapping & Wireframes",
    bg: "rgba(56, 189, 248, 0.14)",
    color: "#38BDF8",
    border: "rgba(56, 189, 248, 0.3)",
  },
  {
    code: "Bl",
    name: "Blender",
    role: "3D Props, Lighting & Rendering",
    bg: "rgba(251, 146, 60, 0.14)",
    color: "#FB923C",
    border: "rgba(251, 146, 60, 0.3)",
  },
  {
    code: "Ps",
    name: "Adobe Photoshop",
    role: "Posters, Retouching & Social Creatives",
    bg: "rgba(96, 165, 250, 0.14)",
    color: "#60A5FA",
    border: "rgba(96, 165, 250, 0.3)",
  },
  {
    code: "Ai",
    name: "Adobe Illustrator",
    role: "Logos, Vector Art & Brand Identity",
    bg: "rgba(251, 191, 36, 0.14)",
    color: "#FBBF24",
    border: "rgba(251, 191, 36, 0.3)",
  },
  {
    code: "Cv",
    name: "Canva",
    role: "Quick Layouts, Banners & Marketing Assets",
    bg: "rgba(45, 212, 191, 0.14)",
    color: "#2DD4BF",
    border: "rgba(45, 212, 191, 0.3)",
  },
];

const videoSoftware = [
  {
    code: "Pr",
    name: "Adobe Premiere Pro",
    role: "Video Editing, Cuts & Reels",
    bg: "rgba(167, 139, 250, 0.14)",
    color: "#A78BFA",
    border: "rgba(167, 139, 250, 0.3)",
  },
  {
    code: "Ae",
    name: "Adobe After Effects",
    role: "Motion Graphics & VFX Compositing",
    bg: "rgba(196, 181, 253, 0.14)",
    color: "#C4B5FD",
    border: "rgba(196, 181, 253, 0.3)",
  },
  {
    code: "Dr",
    name: "DaVinci Resolve",
    role: "Color Grading & Finishing",
    bg: "rgba(244, 114, 182, 0.14)",
    color: "#F472B6",
    border: "rgba(244, 114, 182, 0.3)",
  },
  {
    code: "Cc",
    name: "CapCut",
    role: "Short-Form Reels & Social Edits",
    bg: "rgba(148, 163, 184, 0.14)",
    color: "#E2E8F0",
    border: "rgba(148, 163, 184, 0.3)",
  },
];

function SkillCard({ code, name, role, bg, color, border }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-gray-700 hover:opacity-95 transition-opacity">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg flex-shrink-0 border"
        style={{ backgroundColor: bg, color: color, borderColor: border }}
      >
        {code}
      </div>
      <div>
        <h3 className="text-base font-semibold text-dark-heading dark:text-light-heading">
          {name}
        </h3>
        <p className="text-sm text-content">{role}</p>
      </div>
    </div>
  );
}

function Technologies() {
  return (
    <main className="container mx-auto max-width pt-10 pb-20">
      <section>
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Skills &amp; Software
        </h1>
        <p className="text-content py-2 lg:max-w-3xl">
          Tools I use for 3D modeling, graphic design, branding, and video
          editing.
        </p>

        <h2 className="text-xl text-dark-heading dark:text-light-heading md:text-2xl font-bold pt-8 pb-4">
          3D Modeling &amp; Graphic Design
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreSoftware.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>

        <h2 className="text-xl text-dark-heading dark:text-light-heading md:text-2xl font-bold pt-12 pb-4">
          Video Editing &amp; Motion Graphics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {videoSoftware.map((skill) => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Technologies;
