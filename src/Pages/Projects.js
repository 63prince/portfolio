import React, { useState } from "react";
import Project from "../Components/Project";
import { projectDetails } from "../Details";

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Graphic Design", "3D Modeling"];

  // Agar kisi purane project mein category nahi hai to use "Graphic Design" maan lein
  const filteredProjects =
    selectedCategory === "All"
      ? projectDetails
      : projectDetails.filter(
          (item) => (item.category || "Graphic Design") === selectedCategory
        );

  return (
    <main className="container mx-auto max-width pt-10 mb-20">
      <section>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
              Projects
            </h1>
            <p className="text-content py-2 lg:max-w-3xl">
              Selected Graphic Design branding, posters, social media creatives,
              and 3D models, renders &amp; wireframes.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-md"
                    : "bg-gray-200 dark:bg-dark-card text-dark-heading dark:text-light-content hover:opacity-80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 pt-6">
          {filteredProjects.map(
            ({
              title,
              image,
              description,
              techstack,
              previewLink,
              githubLink,
            }) => (
              <Project
                key={title}
                title={title}
                image={image}
                description={description}
                techstack={techstack}
                previewLink={previewLink}
                githubLink={githubLink}
              />
            )
          )}
        </div>
      </section>
    </main>
  );
}

export default Projects;
