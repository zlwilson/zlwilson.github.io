document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".portfolio-track");
  const overlay = document.getElementById("portfolioOverlay");
  const closeButton = document.getElementById("closeModal");
  const modalImage = document.getElementById("modalImage");
  const desktopQuery = window.matchMedia("(min-width: 769px)");
  let activeItem = null;
  let pagePosition = 0;
  let bodyStyles = "";

  function openOverlay(item) {
    if (overlay.open) return;
    activeItem = item;
    modalImage.src = item.dataset.image;
    modalImage.alt = item.dataset.title;
    for (const [id, field] of Object.entries({
      modalTitle: "title", modalYear: "year", modalClient: "client",
      modalRole: "role", modalTools: "tools",
    })) {
      document.getElementById(id).textContent = item.dataset[field] || "";
    }
    // Descriptions are authored locally in index.html.
    document.getElementById("modalDescription").innerHTML = item.dataset.description;

    pagePosition = window.scrollY;
    bodyStyles = document.body.style.cssText;
    // A fixed body also prevents background scrolling in mobile Safari.
    Object.assign(document.body.style, {
      position: "fixed", top: `-${pagePosition}px`, width: "100%",
    });
    overlay.showModal();
    overlay.scrollTop = 0;
    closeButton.focus({ preventScroll: true });
  }

  document.querySelectorAll(".portfolio-item").forEach((item) => {
    item.addEventListener("click", () => openOverlay(item));
  });
  closeButton.addEventListener("click", () => overlay.close());
  // Native dialog handles Escape, focus trapping, and inert background content.
  overlay.addEventListener("close", () => {
    document.body.style.cssText = bodyStyles;
    window.scrollTo({ top: pagePosition, behavior: "instant" });
    activeItem?.focus({ preventScroll: true });
  });

  document.addEventListener("wheel", (event) => {
    if (!desktopQuery.matches || overlay.open || event.ctrlKey || event.shiftKey) return;
    const bounds = track.getBoundingClientRect();
    const headerBottom = document.querySelector(".header").getBoundingClientRect().bottom;
    if (bounds.bottom <= headerBottom || bounds.top >= window.innerHeight) return;
    // Leave horizontal trackpad gestures and browser zoom to the browser.
    if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
    const delta = event.deltaY * unit;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const canScroll = delta > 0 ? track.scrollLeft < maxScroll - 1 : track.scrollLeft > 1;
    // At either end, vertical scrolling continues down/up the page.
    if (!canScroll || !event.cancelable) return;
    event.preventDefault();
    const previous = track.scrollLeft;
    track.scrollLeft = Math.max(0, Math.min(maxScroll, previous + delta));
    const remainder = delta - (track.scrollLeft - previous);
    if (remainder) window.scrollBy({ top: remainder, behavior: "instant" });
  }, { passive: false });
});
