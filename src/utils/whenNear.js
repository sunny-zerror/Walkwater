// Sets each element up once, when it comes within a screen of the viewport. Splitting every text of a page at
// once would hold the page up while it loads.
export const whenNear = (elements, setUp) => {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        setUp(target);
      }),
    { rootMargin: "100% 0px" }
  );
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
};
