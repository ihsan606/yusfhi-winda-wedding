export function advanceToSection(sectionId: string) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const behavior: ScrollBehavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
  section.scrollIntoView({ behavior, block: "start" });

  const heading = document.getElementById(`${sectionId}-title`);
  if (heading instanceof HTMLElement) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}
