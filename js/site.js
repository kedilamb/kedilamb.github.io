/**
 * Kedi Hickman Portfolio — Shared Navigation & Interactive Video Helper
 *
 * Edit PROJECTS below to reorder, rename, or add new campaigns in one place;
 * every page's sidebar navigation syncs automatically from this list.
 */

const PROJECTS = [
  { title: "Run Back The Miracle", slug: "miracle" },
  { title: "Dear World", slug: "dear-world" },
  { title: "Knicks Championship", slug: "knicks" },
  { title: "Hasbro (spec)", slug: "potato" },
  { title: "Subway (spec)", slug: "cookie" },
  { title: "Timex (spec)", slug: "timex" },
];

(function initPortfolio() {
  // 1. Sync sidebar navigation from PROJECTS so future edits only happen once
  const navLists = document.querySelectorAll("[data-project-nav]");
  if (navLists.length > 0) {
    const rootPrefix = document.body.dataset.root || "./";
    navLists.forEach((ul) => {
      ul.innerHTML = PROJECTS.map(
        (p) => `<li><a href="${rootPrefix}${p.slug}/">${p.title}</a></li>`
      ).join("");
    });
  }

  // 2. Click-to-play video cards (e.g. Hasbro TikToks & Miracle teaser)
  document.querySelectorAll("[data-click-video]").forEach((wrapper) => {
    const video = wrapper.querySelector("video");
    const btn = wrapper.querySelector(".video-play-btn");
    if (!video) return;

    const startPlayback = () => {
      // Pause any other unmuted click-to-play videos currently playing
      document.querySelectorAll("[data-click-video] video").forEach((other) => {
        if (other !== video && !other.paused) {
          other.pause();
        }
      });
      wrapper.classList.add("is-playing");
      video.controls = true;
      video.play().catch(() => {});
    };

    if (btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        startPlayback();
      });
    }

    wrapper.addEventListener("click", () => {
      if (!wrapper.classList.contains("is-playing")) {
        startPlayback();
      }
    });

    video.addEventListener("ended", () => {
      video.controls = false;
      wrapper.classList.remove("is-playing");
      video.currentTime = 0;
    });
  });

  // 3. Autoplay muted looping videos: ensure smooth playback & click-to-toggle
  document.querySelectorAll("video[data-loop-video]").forEach((video) => {
    video.muted = true;
    video.play().catch(() => {});
    video.addEventListener("click", () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  });
})();
