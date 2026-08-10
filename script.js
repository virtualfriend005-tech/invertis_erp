document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const moreBtn = document.getElementById("moreBtn");
  const moreMenu = document.getElementById("moreMenu");
  const totalAmount = document.getElementById("totalAmount");
  const payNow = document.getElementById("payNow");
  const receiptModal = document.getElementById("receiptModal");
  const receiptAmount = document.getElementById("receiptAmount");
  const closeReceipt = document.getElementById("closeReceipt");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation
  menuToggle?.addEventListener("click", () => {
    mainNav?.classList.toggle("open");
    const isOpen = mainNav?.classList.contains("open");
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // More dropdown
  moreBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    moreMenu?.classList.toggle("open");
  });

  document.addEventListener("click", (event) => {
    if (!moreMenu?.contains(event.target) && event.target !== moreBtn) {
      moreMenu?.classList.remove("open");
    }
  });

  // Fee calculation — only rows actually present in Unpaid Fee are included.
  function calculateTotal() {
    let total = 0;

    document.querySelectorAll("#unpaidBody tr").forEach(row => {
      const checkbox = row.querySelector(".fee-check");
      const input = row.querySelector(".pay-input");

      if (checkbox?.checked) {
        const amount = parseFloat((input?.value || "0").replace(/,/g, "")) || 0;
        total += amount;
      }
    });

    totalAmount.textContent = total.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    return total;
  }

  document.querySelectorAll(".fee-check").forEach(checkbox => {
    checkbox.addEventListener("change", calculateTotal);
  });

  document.querySelectorAll(".pay-input").forEach(input => {
    input.addEventListener("input", calculateTotal);
  });

  // Demo Pay Now
  payNow?.addEventListener("click", () => {
    const total = calculateTotal();

    if (total <= 0) {
      alert("Payment is not processed for zero amount.");
      return;
    }

    receiptAmount.textContent = "₹" + total.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    receiptModal?.classList.add("open");
  });

  closeReceipt?.addEventListener("click", () => {
    receiptModal?.classList.remove("open");
  });

  receiptModal?.addEventListener("click", (event) => {
    if (event.target === receiptModal) {
      receiptModal.classList.remove("open");
    }
  });

  // Print receipt buttons
  document.querySelectorAll(".print-btn").forEach(button => {
    button.addEventListener("click", () => {
      const amount = button.dataset.receipt || "0.00";

      receiptAmount.textContent = "₹" + amount;
      receiptModal?.classList.add("open");
    });
  });

  // Back to top
  window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
      backToTop?.classList.add("show");
    } else {
      backToTop?.classList.remove("show");
    }
  });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  calculateTotal();
});
