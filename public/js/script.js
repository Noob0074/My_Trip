//form 
(() => {
    'use strict';

    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');

        }, false);
    });
})();

//flash 
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".custom-alert").forEach((alert) => {

        const closeBtn = alert.querySelector(".btn-close");

        function closeAlert() {
            if (alert.classList.contains("hide-alert")) return;

            alert.classList.add("hide-alert");

            setTimeout(() => {
                alert.remove();
            }, 500);
        }

        const timer = setTimeout(closeAlert, 3000);

        closeBtn.addEventListener("click", () => {
            clearTimeout(timer);
            closeAlert();
        });

    });
});
//image
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".gallery-slide");
    const prevBtn = document.querySelector(".gallery-prev");
    const nextBtn = document.querySelector(".gallery-next");
    const counter = document.getElementById("imageCounter");

    let currentIndex = 0;

    if (slides.length <= 1) return;

    function showSlide(index) {

        slides[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");

        counter.textContent = currentIndex + 1;
    }

    nextBtn.addEventListener("click", function () {
        showSlide(currentIndex + 1);
    });

    prevBtn.addEventListener("click", function () {
        showSlide(currentIndex - 1);
    });

});


const imageInput = document.getElementById("images");

if (imageInput) {
    imageInput.addEventListener("change", function () {
        if (this.files.length > 5) {
            alert("You can upload a maximum of 5 images.");
            this.value = "";
        }
    });
}

// Replace broken listing images without using an inline onerror handler.
document.querySelectorAll(".js-fallback-image").forEach((image) => {
    image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        image.src = "/images/default.jpg";
    });
});

//review sort
const reviewSort = document.getElementById("reviewSort");
const reviewsContainer = document.getElementById("reviewsContainer");

if (reviewSort && reviewsContainer) {

    reviewSort.addEventListener("change", function () {

        const reviews = Array.from(
            reviewsContainer.querySelectorAll(".review-card")
        );

        reviews.sort((a, b) => {

            const dateA = Number(a.dataset.created);
            const dateB = Number(b.dataset.created);

            if (reviewSort.value === "newest") {
                return dateB - dateA;
            }

            return dateA - dateB;

        });

        reviews.forEach(review => {
            reviewsContainer.appendChild(review);
        });

    });

}

// Toggle Password Visibility
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");
const confirmPasswordInput = document.getElementById("confirmPassword");

if (togglePassword && passwordInput) {
    togglePassword.addEventListener("click", function () {
        const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
        passwordInput.setAttribute("type", type);
        this.classList.toggle("fa-eye");
        this.classList.toggle("fa-eye-slash");
    });
}

if (toggleConfirmPassword && confirmPasswordInput) {
    toggleConfirmPassword.addEventListener("click", function () {
        const type = confirmPasswordInput.getAttribute("type") === "password" ? "text" : "password";
        confirmPasswordInput.setAttribute("type", type);
        this.classList.toggle("fa-eye");
        this.classList.toggle("fa-eye-slash");
    });
}

// Confirm Password Validation (Signup page)
if (passwordInput && confirmPasswordInput) {
    function checkPassword() {
        if (confirmPasswordInput.value === "") {
            confirmPasswordInput.setCustomValidity("");
        } else if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordInput.setCustomValidity("Passwords do not match!");
        } else {
            confirmPasswordInput.setCustomValidity("");
        }
    }

    passwordInput.addEventListener("input", checkPassword);
    confirmPasswordInput.addEventListener("input", checkPassword);
}

document.addEventListener("submit", function (e) {
   

    if (e.target.classList.contains("confirm-delete")) {
        const result = confirm("Are you sure you want to delete this review?");

        if (!result) {
            e.preventDefault();
        }
    }
});
