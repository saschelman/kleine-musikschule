document.addEventListener("DOMContentLoaded", function () {
  const cards = Array.from(document.querySelectorAll(".faq-card"));
  const detailsList = cards
    .map(function (card) {
      return card.querySelector("details");
    })
    .filter(Boolean);

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function openDetails(details) {
    const summary = details.querySelector("summary");
    const content = details.querySelector(".faq-content");
    if (!content) {
      details.setAttribute("open", "");
      if (summary) summary.setAttribute("aria-expanded", "true");
      return;
    }

    clearTimeout(details._closeTimer);
    details.classList.remove("is-closing");
    details.setAttribute("open", "");
    if (summary) summary.setAttribute("aria-expanded", "true");

    if (reducedMotion) {
      content.style.maxHeight = "none";
      content.style.opacity = "1";
      content.style.transform = "translateY(0)";
      return;
    }

    content.style.maxHeight = "0px";
    content.style.opacity = "0";
    content.style.transform = "translateY(-6px)";

    // Force reflow so transition starts cleanly from 0
    void content.offsetHeight;

    const targetHeight = content.scrollHeight;
    content.style.maxHeight = targetHeight + "px";
    content.style.opacity = "1";
    content.style.transform = "translateY(0)";

    details._openTimer = window.setTimeout(function () {
      if (details.hasAttribute("open") && !details.classList.contains("is-closing")) {
        content.style.maxHeight = "none";
      }
    }, 340);
  }

  function closeDetails(details) {
    if (!details.hasAttribute("open")) return;
    const summary = details.querySelector("summary");
    const content = details.querySelector(".faq-content");
    if (summary) summary.setAttribute("aria-expanded", "false");

    clearTimeout(details._openTimer);

    if (!content || reducedMotion) {
      details.removeAttribute("open");
      details.classList.remove("is-closing");
      if (content) {
        content.style.maxHeight = "";
        content.style.opacity = "";
        content.style.transform = "";
      }
      return;
    }

    details.classList.add("is-closing");
    content.style.maxHeight = content.scrollHeight + "px";
    content.style.opacity = "1";
    content.style.transform = "translateY(0)";

    void content.offsetHeight;

    content.style.maxHeight = "0px";
    content.style.opacity = "0";
    content.style.transform = "translateY(-4px)";

    clearTimeout(details._closeTimer);
    details._closeTimer = window.setTimeout(function () {
      details.removeAttribute("open");
      details.classList.remove("is-closing");
      content.style.maxHeight = "";
      content.style.opacity = "";
      content.style.transform = "";
    }, 250);
  }

  detailsList.forEach(function (details) {
    const summary = details.querySelector("summary");
    if (!summary) return;

    summary.setAttribute("aria-expanded", details.hasAttribute("open") ? "true" : "false");

    summary.addEventListener("click", function (e) {
      e.preventDefault();
      const isOpen = details.hasAttribute("open") && !details.classList.contains("is-closing");

      detailsList.forEach(function (item) {
        if (item !== details) {
          closeDetails(item);
        }
      });

      if (isOpen) {
        closeDetails(details);
      } else {
        openDetails(details);
      }
    });
  });

  const searchInput = document.getElementById("faqSearch");
  const noResults = document.getElementById("faqNoResults");

  if (!searchInput) return;

  searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    cards.forEach(function (card) {
      const summaryText = (
        card.querySelector("summary") && card.querySelector("summary").textContent
          ? card.querySelector("summary").textContent
          : ""
      ).toLowerCase();
      const answerText = (
        card.querySelector(".faq-content") && card.querySelector(".faq-content").textContent
          ? card.querySelector(".faq-content").textContent
          : ""
      ).toLowerCase();

      const isMatch = query === "" || summaryText.includes(query) || answerText.includes(query);

      card.classList.toggle("is-hidden", !isMatch);

      if (isMatch) {
        visibleCount += 1;
      } else {
        const details = card.querySelector("details");
        if (details) {
          closeDetails(details);
        }
      }
    });

    if (noResults) {
      noResults.classList.toggle("is-visible", visibleCount === 0);
    }
  });
});
