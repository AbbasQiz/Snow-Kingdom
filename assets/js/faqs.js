document.addEventListener("DOMContentLoaded", () => {
    const details = document.querySelectorAll(".faq-list details");

    details.forEach((detail) => {
      const summary = detail.querySelector("summary");

      summary.addEventListener("click", (e) => {
        e.preventDefault(); // stop default browser toggle

        // Close all first
        details.forEach((other) => {
          other.removeAttribute("open");
        });

        // Then open the clicked one (if it wasn’t already open)
        if (!detail.hasAttribute("data-open")) {
          detail.setAttribute("open", "");
          detail.setAttribute("data-open", "true");
        } else {
          detail.removeAttribute("data-open");
        }
      });
    });
  });