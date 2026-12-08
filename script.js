document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const downloadBtn = document.getElementById("downloadApkBtn");
  const statusEl = document.getElementById("downloadStatus");

  if (downloadBtn && statusEl) {
    downloadBtn.addEventListener("click", () => {
      statusEl.textContent =
        "Starting download... If prompted by Android, allow installing apps from your browser.";
    });
  }
});