const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});


const modal = document.getElementById("productModal");
const closeBtn = document.querySelector(".close-button");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

// Open modal on click
document.querySelectorAll('.more-details-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Get data attributes
    const title = btn.getAttribute('data-title');
    const listItems = btn.getAttribute('data-list').split(',');

    // Populate Modal
    modalTitle.innerText = title;
    modalBody.innerHTML = `<ul>${listItems.map(item => `<li>${item.trim()}</li>`).join('')}</ul>`;
    
    modal.style.display = "block";
  });
});

// Close modal logic
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };

// Review Modal Elements
const reviewModal = document.getElementById("reviewModal");
const openReviewBtn = document.getElementById("openReview");
const closeReviewBtn = document.querySelector(".close-review");
const reviewForm = document.getElementById("reviewForm");

// Open Review Modal
openReviewBtn.onclick = () => {
  reviewModal.style.display = "block";
};

// Close Review Modal
closeReviewBtn.onclick = () => {
  reviewModal.style.display = "none";
};



// Global click to close any modal
window.onclick = (event) => {
  if (event.target == reviewModal) {
    reviewModal.style.display = "none";
  }
  if (event.target == document.getElementById("productModal")) {
    document.getElementById("productModal").style.display = "none";
  }
};