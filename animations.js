(() => {
  const { gsap, ScrollTrigger } = window;
  if (!gsap) return;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const photo = document.querySelector(".hero-image img");
  const media = gsap.matchMedia();
  let openingPlayed = false;

  media.add(
    {
      fullMotion: "(prefers-reduced-motion: no-preference)",
      reducedMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { fullMotion } = context.conditions;

      if (!openingPlayed && fullMotion && photo.getBoundingClientRect().bottom > 0) {
        openingPlayed = true;
        gsap.from(photo, {
          scale: 1.14,
          duration: 1.25,
          ease: "power3.out",
          clearProps: "transform",
        });
      }

      if (!ScrollTrigger) return;

      document.querySelectorAll(".project").forEach((project, index) => {
        const from = fullMotion ? { y: 22, opacity: 0.55 } : { opacity: 0.72 };
        const to = fullMotion ? { y: 0, opacity: 1 } : { opacity: 1 };

        gsap.fromTo(project, from, {
          ...to,
          duration: fullMotion ? 0.68 : 0.24,
          ease: "power2.out",
          immediateRender: false,
          clearProps: fullMotion ? "transform,opacity" : "opacity",
          scrollTrigger: {
            id: "project-" + (index + 1),
            trigger: project,
            start: "top 92%",
            once: true,
          },
        });
      });
    },
  );

  if (!ScrollTrigger) return;

  media.add("(min-width: 55rem) and (prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(".studio-photo img", { scale: 1.08, yPercent: -2.6 }, {
      scale: 1.08,
      yPercent: 2.6,
      ease: "none",
      scrollTrigger: {
        id: "studio-photo",
        trigger: ".studio-photo",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.45,
      },
    });
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
