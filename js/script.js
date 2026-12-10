// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// PDF Viewer Functions
function openPdf(pdfUrl) {
  const viewer = document.getElementById("pdf-viewer");
  viewer.src = pdfUrl + "#view=fitH";
  document.getElementById("pdf-modal").style.display = "block";
}

function closePdf() {
  document.getElementById("pdf-modal").style.display = "none";
  document.getElementById("pdf-viewer").src = "";
}

// Close PDF modal when clicking outside
window.addEventListener("click", function (event) {
  if (event.target == document.getElementById("pdf-modal")) {
    closePdf();
  }
});

// Gallery Filter functionality
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
      });

      this.classList.add("active");

      const filter = this.getAttribute("data-filter");
      const items = document.querySelectorAll(".gallery-item");

      items.forEach((item) => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });
});

// Timeline: when it scrolls into view, the big years fill in one after another.
(function () {
    const timeline = document.querySelector('.timeline-container');
    if (!timeline) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
        timeline.classList.add('is-visible');
        return;
    }
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                timeline.classList.add('is-visible');
                observer.disconnect();
            }
        });
    }, { threshold: 0.35 });
    observer.observe(timeline);
})();

// Skills: click one and "used in" opens right under it
(function () {
    var buttons = document.querySelectorAll('#skills .skill');
    if (!buttons.length) return;
    var projectNames = ['Applyd', 'BookNook', 'domainsbillig.de', 'StendenScape', 'StorySpots', 'Task Manager', 'Art installation'];

    buttons.forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
        var proof = document.createElement('p');
        proof.className = 'skill-proof';
        var used = btn.dataset.used;
        proof.appendChild(document.createTextNode('used in ' + used + ' '));
        var isProject = used.split(',').some(function (u) { return projectNames.indexOf(u.trim()) > -1; });
        if (isProject) {
            var a = document.createElement('a');
            a.href = 'projects.html';
            a.textContent = 'see projects \u2192';
            proof.appendChild(a);
        }
        btn.parentNode.appendChild(proof);

        btn.addEventListener('click', function () {
            var open = btn.classList.contains('is-active');
            buttons.forEach(function (b) { b.classList.remove('is-active'); b.setAttribute('aria-expanded', 'false'); });
            if (!open) { btn.classList.add('is-active'); btn.setAttribute('aria-expanded', 'true'); }
        });
    });
    var start = Array.prototype.find.call(buttons, function (b) { return b.textContent.trim() === 'React'; });
    if (start) start.click();
})();
