"use client";

import { useEffect } from "react";

const SELECTOR = "[data-scroll-reveal]";

export default function ScrollRevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add("scroll-reveal-ready");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(SELECTOR).forEach((element) => {
        element.classList.add("is-visible");
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    let frameId = null;

    const observeElements = () => {
      document.querySelectorAll("main > section:not([data-scroll-reveal])").forEach((element) => {
        element.setAttribute("data-scroll-reveal", "");
        element.classList.add("nestora-enter");
      });
      document.querySelectorAll("main .grid").forEach((element) => {
        if (element.children.length > 1 && !element.hasAttribute("data-scroll-reveal")) {
          element.setAttribute("data-scroll-reveal", "");
          element.classList.add("nestora-stagger");
        }
      });
      document.querySelectorAll(`${SELECTOR}:not(.is-visible)`).forEach((element) => {
        observer.observe(element);
      });
    };

    const scheduleObserve = () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        observeElements();
      });
    };

    observeElements();
    scheduleObserve();
    const mutationObserver = new MutationObserver(scheduleObserve);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      mutationObserver.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("scroll-reveal-ready");
    };
  }, []);

  return null;
}
