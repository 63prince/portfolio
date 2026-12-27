import React, { useEffect, useState } from "react";

const CLOUD_NAME = "dp3o0xmai";

const TAG_SOURCES = [
  { tag: "graphic", resourceType: "image", category: "Graphic Design" },
  { tag: "3d", resourceType: "image", category: "3D Modeling" },
  { tag: "video", resourceType: "video", category: "Video Editing" },
  { tag: "portfolio", resourceType: "image", category: "Portfolio" },
  { tag: "portfolio", resourceType: "video", category: "Portfolio" },
];

const CATEGORIES = ["All", "Graphic Design", "3D Modeling", "Video Editing"];

function encodePublicId(publicId) {
  return String(publicId || "")
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

function formatTitle(item) {
  if (item.context && item.context.custom && item.context.custom.caption) {
    return item.context.custom.caption;
  }
  const parts = String(item.public_id || "Project").split("/");
  const rawName = parts[parts.length - 1];
  return rawName
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function getDescription(item) {
  if (item.context && item.context.custom && item.context.custom.alt) {
    return item.context.custom.alt;
  }
  return "";
}

function buildAssetUrls(item, resourceType) {
  const ext = item.format ? `.${item.format}` : "";
  const version = item.version ? `v${item.version}/` : "";
  const encodedId = encodePublicId(item.public_id);

  if (resourceType === "video") {
    return {
      thumb: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/so_0,f_jpg,q_auto,w_800/${version}${encodedId}.jpg`,
      full: `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/f_auto,q_auto/${version}${encodedId}${ext}`,
    };
  }
  return {
    thumb: `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_800/${version}${encodedId}${ext}`,
    full: `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/${version}${encodedId}${ext}`,
  };
}

function Projects() {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCloudinaryWork() {
      try {
        const responses = await Promise.all(
          TAG_SOURCES.map(async (source) => {
            const url = `https://res.cloudinary.com/${CLOUD_NAME}/${source.resourceType}/list/${source.tag}.json`;
            try {
              const res = await fetch(url, { cache: "no-store" });
              if (!res.ok) return [];
              const data = await res.json();
              const list = Array.isArray(data.resources) ? data.resources : [];
              return list.map((item) => ({ item, source }));
            } catch {
              return [];
            }
          })
        );

        const uniqueMap = new Map();
        responses.flat().forEach(({ item, source }) => {
          const key = `${source.resourceType}:${item.public_id}`;
          if (!uniqueMap.has(key)) {
            const urls = buildAssetUrls(item, source.resourceType);
            uniqueMap.set(key, {
              id: key,
              title: formatTitle(item),
              description: getDescription(item),
              category: source.category,
              resourceType: source.resourceType,
              thumb: urls.thumb,
              full: urls.full,
              createdAt: item.created_at || "",
            });
          }
        });

        const sorted = Array.from(uniqueMap.values()).sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt)
        );

        if (isMounted) {
          setItems(sorted);
          setLoading(false);
        }
      } catch {
        if (isMounted) {
          setItems([]);
          setLoading(false);
        }
      }
    }

    loadCloudinaryWork();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!selected) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((work) => work.category === activeCategory);

  return (
    <main className="container mx-auto max-width pt-10 pb-24">
      <section>
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Projects
        </h1>
        <p className="text-content py-2 lg:max-w-3xl">
          Selected graphic design, 3D modeling, and video editing work.
        </p>

        <div className="flex flex-wrap gap-3 pt-6 pb-8">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
                style={
                  isActive
                    ? {
                        backgroundColor: "#0b0d14",
                        color: "#e0f2fe",
                        border: "1px solid #38bdf8",
                        boxShadow:
                          "0 0 8px rgba(56, 189, 248, 0.45), 0 0 16px rgba(168, 85, 247, 0.25)",
                      }
                    : {
                        backgroundColor: "transparent",
                        color: "#9ca3af",
                        border: "1px solid rgba(156, 163, 175, 0.3)",
                      }
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        {loading && <p className="text-content py-6">Loading projects...</p>}

        {!loading && filteredItems.length === 0 && (
          <div className="p-6 rounded-xl bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-gray-700 text-content">
            No projects found in this category yet.
          </div>
        )}

        {!loading && filteredItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => setSelected(work)}
                className="text-left rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-card border border-gray-200 dark:border-gray-700 hover:border-sky-400 transition-all"
              >
                <div
                  className="relative w-full overflow-hidden flex items-center justify-center"
                  style={{ height: "300px", backgroundColor: "#0b0d14" }}
                >
                  <img
                    src={work.thumb}
                    alt={work.title}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                  {work.resourceType === "video" && (
                    <span
                      className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: "rgba(11, 13, 20, 0.85)" }}
                    >
                      &#9654; Video
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <span
                    className="text-xs font-medium"
                    style={{ color: "#38bdf8" }}
                  >
                    {work.category}
                  </span>
                  <h2 className="text-base font-semibold text-dark-heading dark:text-light-heading pt-1">
                    {work.title}
                  </h2>
                  {work.description && (
                    <p className="text-sm text-content pt-1">
                      {work.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-xl overflow-hidden bg-dark-card border border-gray-700 p-4"
            style={{ backgroundColor: "#0b0d14" }}
          >
            <div className="flex justify-between items-center pb-3">
              <div>
                <h3 className="text-lg font-semibold text-light-heading">
                  {selected.title}
                </h3>
                <p className="text-xs" style={{ color: "#38bdf8" }}>
                  {selected.category}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelected(null)}
                className="px-3 py-1 rounded-lg text-sm font-medium text-light-heading border border-gray-600 hover:border-sky-400"
              >
                Close
              </button>
            </div>

            {selected.resourceType === "video" ? (
              <video
                src={selected.full}
                controls
                autoPlay
                playsInline controlsList="nodownload" disablePictureInPicture onContextMenu={(e) => e.preventDefault()}
                className="w-full rounded-lg"
                style={{ maxHeight: "75vh" }}
              />
            ) : (
              <img
                src={selected.full}
                alt={selected.title}
                className="w-full object-contain rounded-lg"
                style={{ maxHeight: "75vh" }}
              />
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default Projects;
