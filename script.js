const year = document.querySelector("#year");
const reveals = document.querySelectorAll(".reveal");

if (year) {
  year.textContent = new Date().getFullYear();
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
    }
  );

  reveals.forEach((section) => revealObserver.observe(section));
} else {
  reveals.forEach((section) => section.classList.add("is-visible"));
}
