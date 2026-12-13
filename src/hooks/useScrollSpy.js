import { useEffect, useState } from "react";

/**
 * Returns the id of the section currently under the sticky navbar.
 * @param {string[]} ids    ordered section ids - MUST be a stable reference (module constant)
 * @param {number}   offset sticky navbar height in px
 */
export const useScrollSpy = (ids, offset = 0) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      // Short last section can never reach the activation line, so handle page bottom explicitly.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) return setActive(ids[ids.length - 1]);

      const line = offset + window.innerHeight * 0.2;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ids, offset]);

  return active;
};
