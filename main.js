const mobileMenu = document.querySelector(".mobile-nav");
const menuTrigger = mobileMenu.querySelector("summary");

document.addEventListener("click", (event) => {
  if (mobileMenu.open && (!mobileMenu.contains(event.target) || event.target.closest("a"))) {
    mobileMenu.open = false;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuTrigger.focus();
  }
});

const dialog = document.querySelector(".project-dialog");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (typeof dialog.showModal === "function") {
  const image = new Image();
  image.className = "dialog-image";
  dialog.querySelector(".dialog-image-wrap").append(image);
  const title = dialog.querySelector(".dialog-title");
  const description = dialog.querySelector(".dialog-description");
  const source = dialog.querySelector(".dialog-source");
  const dialogContent = dialog.querySelector(".dialog-content");
  let activeProject;
  let dialogAnimation;
  let backdropPressed = false;

  for (const link of document.querySelectorAll("[data-project]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      activeProject = link;

      const preview = link.querySelector("img");
      image.src = preview.currentSrc || preview.src;
      image.alt = preview.alt;
      title.textContent = link.querySelector("h3").textContent;
      description.textContent = link.closest(".project").querySelector(".project-description").textContent;
      source.href = link.href;
      dialog.showModal();

      if (event.detail > 0 && window.Motion?.animate) {
        const reduced = motionPreference.matches;
        const keyframes = reduced
          ? { opacity: [0.7, 1] }
          : { opacity: [0.5, 1], transform: ["translateY(18px) scale(.982)", "translateY(0) scale(1)"] };
        dialogAnimation = window.Motion.animate(
          dialogContent,
          keyframes,
          { duration: reduced ? 0.16 : 0.31, ease: [0.23, 1, 0.32, 1] },
        );
      }
    });
  }

  dialog.addEventListener("pointerdown", (event) => {
    backdropPressed = event.target === dialog;
  });

  dialog.addEventListener("click", (event) => {
    if (backdropPressed && event.target === dialog) dialog.close();
    backdropPressed = false;
  });

  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    dialogAnimation?.cancel();
    dialogAnimation = undefined;
    backdropPressed = false;
    activeProject?.focus({ preventScroll: true });
  });

  motionPreference.addEventListener("change", ({ matches }) => {
    if (matches) dialogAnimation?.cancel();
  });
}

