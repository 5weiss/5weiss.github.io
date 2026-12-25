const fs = require("fs");
const path = require("path");

const IMAGE_DIR = "src/images";
const IMAGE_TYPES = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg"];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// `npm run build` makes the published site; `npm start` is for editing. Unfinished parts only
// show while editing.
const publishing = () => process.env.ELEVENTY_RUN_MODE === "build";
const HIDDEN = "<!--unfinished-->";

// Clears up after hidden notes and missing pictures: drops the bullet or paragraph a note was in,
// then any list, photo grid or heading left with nothing under it.
function removeUnfinished(html) {
  html = html
    .replace(/<li>(?:(?!<\/?li\b)[\s\S])*?<!--unfinished-->(?:(?!<\/?li\b)[\s\S])*?<\/li>/g, "")
    .replace(/<p\b[^>]*>(?:(?!<\/?p\b)[\s\S])*?<!--unfinished-->(?:(?!<\/?p\b)[\s\S])*?<\/p>/g, "")
    .replaceAll(HIDDEN, "")
    .replace(/<li>\s*<\/li>|<p>\s*<\/p>/g, "")
    .replace(/<ul>\s*<\/ul>/g, "")
    .replace(/<div class="photo-grid[^"]*">\s*<\/div>/g, "");
  let before;
  do {
    before = html;
    html = html
      .replace(/<h3>[^<]*<\/h3>\s*(?=<h[23]\b|<\/article>)/g, "")
      .replace(/<h2>[^<]*<\/h2>\s*(?=<h2\b|<\/article>)/g, "");
  } while (html !== before);
  return html;
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/resume.pdf");
  eleventyConfig.addPassthroughCopy("src/files");
  eleventyConfig.addPassthroughCopy(IMAGE_DIR);
  eleventyConfig.addWatchTarget(IMAGE_DIR);

  // {% photo "camera-pcb/board-front", "What the picture shows", "Optional caption" %}
  // Looks for src/images/camera-pcb/board-front.jpg (or .png, .webp, ...). If it's there,
  // shows it; if not, shows a placeholder box saying what to put there and where.
  eleventyConfig.addShortcode("photo", function (name, description = "", caption = "") {
    const ext = IMAGE_TYPES.find((e) => fs.existsSync(path.join(IMAGE_DIR, name + e)));
    if (!ext && publishing()) return "";
    const media = ext
      ? `<img src="/images/${name}${ext}" alt="${escapeHtml(description)}" loading="lazy">`
      : `<div class="photo-slot"><span>${escapeHtml(description)}</span>` +
        `<code>src/images/${escapeHtml(name)}.jpg</code></div>`;
    const cap = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : "";
    return `<figure class="photo">${media}${cap}</figure>`;
  });

  // {% video "camera-pcb/demo", "What the video shows", "Optional caption" %}
  // Plays src/images/camera-pcb/demo.mp4, with demo.jpg as the still shown before it starts.
  eleventyConfig.addShortcode("video", function (name, description = "", caption = "") {
    const cap = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : "";
    return `<figure class="photo"><video src="/images/${name}.mp4" poster="/images/${name}.jpg" ` +
      `aria-label="${escapeHtml(description)}" controls muted playsinline preload="none"></video>${cap}</figure>`;
  });

  // {% cardPhotos project.images %}: the first one or two of these pictures that exist, for
  // the Projects list. With none yet, a placeholder naming the first file to add.
  eleventyConfig.addShortcode("cardPhotos", function (names = []) {
    const found = [];
    for (const name of names) {
      const ext = IMAGE_TYPES.find((e) => fs.existsSync(path.join(IMAGE_DIR, name + e)));
      if (ext) found.push(`/images/${name}${ext}`);
      if (found.length === 2) break;
    }
    if (!found.length && publishing()) return "";
    if (!found.length) {
      const first = names[0] ? `<code>src/images/${escapeHtml(names[0])}.jpg</code>` : "";
      return `<div class="thumbs"><div class="photo-slot"><span>Add a photo</span>${first}</div></div>`;
    }
    const imgs = found.map((src) => `<img src="${src}" alt="" loading="lazy">`).join("");
    return `<div class="thumbs n${found.length}">${imgs}</div>`;
  });

  // {{ ["microscope/hero", "headshot"] | firstImage }} -> "/images/microscope/hero.jpg", the
  // first of these pictures that exists, or "" if none do. Used for link previews.
  eleventyConfig.addFilter("firstImage", function (names) {
    for (const name of [names].flat(Infinity).filter(Boolean)) {
      const ext = IMAGE_TYPES.find((e) => fs.existsSync(path.join(IMAGE_DIR, name + e)));
      if (ext) return `/images/${name}${ext}`;
    }
    return "";
  });

  // The projects.json entry for a project page, found by its "page" URL.
  eleventyConfig.addFilter("projectFor", (projects, url) => (projects || []).find((p) => p.page === url) || {});

  // Pages with `draft: true` show up while you run `npm start`, but are left out of
  // `npm run build`, so they never reach the published site.
  eleventyConfig.addPreprocessor("drafts", "*", (data) => {
    if (data.draft && publishing()) return false;
  });

  // {{ post.date | readableDate }} -> "December 20, 2026"
  eleventyConfig.addFilter("readableDate", (d) =>
    new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );

  // {% todo "What goes here" %}: a highlighted note for text that still needs writing. Left out
  // of the published site, along with the whole bullet or paragraph it's in.
  eleventyConfig.addShortcode("todo", (note) =>
    publishing() ? HIDDEN : `<span class="todo">${escapeHtml(note)}</span>`
  );

  // {% unfinished %}half a sentence{% endunfinished %}: highlighted while editing, left out of
  // the published site. The rest of the bullet or paragraph stays.
  eleventyConfig.addPairedShortcode("unfinished", (text) =>
    publishing() ? "" : `<span class="todo unfinished">${text}</span>`
  );

  eleventyConfig.addTransform("removeUnfinished", function (content) {
    return publishing() && (this.page.outputPath || "").endsWith(".html") ? removeUnfinished(content) : content;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
