import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import "lenis/dist/lenis.css";
import { useEffect } from "react";

export function useLandingMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        allowNestedScroll: true,
        anchors: { offset: window.innerWidth < 1024 ? -80 : 0 },
        lerp: 0.1,
      });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap
        .timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: {
            end: "center 56%",
            scrub: 0.55,
            start: "top 92%",
            trigger: ".ld-stage-section",
          },
        })
        .from(".ld-stage-card", {
          duration: 1,
          opacity: 0.1,
          rotation: -3,
          scale: 0.8,
          y: 95,
        });
      gsap
        .timeline({
          scrollTrigger: {
            end: "center 52%",
            scrub: 0.6,
            start: "top 88%",
            trigger: ".ld-evening",
          },
        })
        .fromTo(
          ".ld-evening-photo",
          { clipPath: "inset(8% 17% 8% 17% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            duration: 0.7,
            ease: "power2.inOut",
          },
          0
        )
        .from(
          ".ld-evening-photo img",
          { duration: 0.85, ease: "power2.out", scale: 1.24 },
          0
        )
        .from(
          ".ld-evening-copy > p, .ld-evening-copy h2",
          {
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.06,
            y: 16,
          },
          0.35
        )
        .from(
          ".ld-evening-action",
          { duration: 0.5, ease: "power2.out", y: 20 },
          0.5
        );
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-height: 600px)",
      () => {
        const stage = document.querySelector<HTMLElement>(".ld-merge-stage");
        const card = stage?.querySelector<HTMLElement>(".ld-merge-card");
        if (!stage || !card) {
          return;
        }
        const sheet = stage.querySelector(".ld-merge-sheet");
        const inset = () => {
          const top = card.offsetTop;
          const left = card.offsetLeft;
          return `inset(${top}px ${stage.clientWidth - left - card.offsetWidth}px ${stage.clientHeight - top - card.offsetHeight}px ${left}px round 34px)`;
        };
        const scene = gsap.timeline({
          scrollTrigger: {
            end: "bottom bottom",
            invalidateOnRefresh: true,
            scrub: 0.6,
            start: "top bottom",
            trigger: ".ld-merge-section",
          },
        });
        scene
          .fromTo(
            sheet,
            { clipPath: "inset(0px 0px 0px 0px round 0px)" },
            { clipPath: inset, duration: 0.55, ease: "power2.inOut" },
            0.3
          )
          .fromTo(
            sheet,
            { autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.05 },
            0.95
          );
        for (const [i, half] of stage.querySelectorAll("figure").entries()) {
          const radius = () => `${half.offsetHeight / 2}px`;
          scene.fromTo(
            half,
            {
              borderRadius: radius,
              x: () =>
                (i ? 1 : -1) *
                (stage.clientWidth / 2 - half.offsetWidth * 0.35),
            },
            {
              borderRadius: () =>
                i
                  ? `0px ${radius()} ${radius()} 0px`
                  : `${radius()} 0px 0px ${radius()}`,
              duration: 0.5,
              ease: "power2.inOut",
              x: 0,
            },
            0.42
          );
        }
        scene
          .from(
            ".ld-merge-promise",
            { duration: 0.4, ease: "power2.out", y: 46 },
            0.5
          )
          .from(
            ".ld-merge-facts li",
            {
              duration: 0.3,
              ease: "power2.out",
              scale: 0.86,
              stagger: 0.06,
              y: 30,
            },
            0.62
          );
      }
    );
    return () => media.revert();
  }, []);
}
