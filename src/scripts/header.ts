// Sticky header: thin border after scrolling; phone menu (burger) with Escape, link close and focus return.
const header = document.querySelector<HTMLElement>("[data-header]");
const burger = document.querySelector<HTMLButtonElement>("[data-burger]");
const menu = document.querySelector<HTMLElement>("[data-menu]");

if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

if (burger && menu) {
  const root = document.documentElement;
  const setOpen = (open: boolean, returnFocus = false) => {
    burger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector<HTMLElement>("a")?.focus();
    else if (returnFocus) burger.focus();
  };
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") setOpen(false, true);
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}
