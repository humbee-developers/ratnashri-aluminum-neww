// Loads a scroll-animation frame sequence only when its section is close to the
// viewport, instead of downloading every frame of every section on page load.
//
// Frames arrive coarse-to-fine (first frame, then every 16th, 8th, ... then the
// rest), and paint() uses the nearest frame that has loaded, so the animation
// responds to scrolling long before the full sequence is there.
const STRIDES = [16, 8, 4, 2, 1];

export function createFrameLoader({
  count,
  url,
  target,
  getFrame,
  draw,
  concurrency = 8,
}) {
  const images = new Array(count).fill(null);
  let queue = null;
  let painted = null;
  let destroyed = false;

  const nearest = (index) => {
    for (let d = 0; d < count; d++) {
      if (images[index - d]) return images[index - d];
      if (images[index + d]) return images[index + d];
    }
    return null;
  };

  const paint = () => {
    const img = nearest(getFrame());
    if (!img) return;
    painted = img;
    draw(img);
  };

  const next = () => {
    if (destroyed || !queue.length) return;
    const index = queue.shift();
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (destroyed) return;
      images[index] = img;
      if (nearest(getFrame()) !== painted) paint();
      next();
    };
    img.onerror = next; // a missing frame falls back to its neighbour
    img.src = url(index);
  };

  const start = () => {
    if (destroyed || queue) return;
    queue = [
      ...new Set(
        STRIDES.flatMap((stride) =>
          Array.from({ length: Math.ceil(count / stride) }, (_, i) => i * stride)
        )
      ),
    ];
    for (let i = 0; i < concurrency; i++) next();
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    },
    { rootMargin: "100% 0px" }
  );

  // Stay out of the way of the initial page load, unless the visitor is already scrolling.
  const arm = () => {
    window.removeEventListener("load", arm);
    window.removeEventListener("scroll", arm);
    if (!destroyed) observer.observe(target);
  };
  if (document.readyState === "complete") {
    arm();
  } else {
    window.addEventListener("load", arm);
    window.addEventListener("scroll", arm, { passive: true });
  }

  return {
    paint,
    destroy() {
      destroyed = true;
      observer.disconnect();
      window.removeEventListener("load", arm);
      window.removeEventListener("scroll", arm);
    },
  };
}
