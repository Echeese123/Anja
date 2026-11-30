
document.addEventListener("DOMContentLoaded", function () {

    const toggle = document.querySelector("#toggle");
    const menuLinks = document.querySelectorAll(".menu a");
    const contactForm = document.querySelector(".contact form");

    // MOBILE MENU

    if (toggle) {

        menuLinks.forEach(function (link) {

            link.addEventListener("click", function () {
                toggle.checked = false;
            });

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                toggle.checked = false;
            }

        });

    }

    // ACTIVE NAVIGATION LINK

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    menuLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });

    // CONTACT FORM

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = contactForm.querySelector('input[type="text"]');
            const email = contactForm.querySelector('input[type="email"]');
            const message = contactForm.querySelector("textarea");

            if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
                alert("Molimo popunite sva polja!");
                return;
            }

            if (!email.checkValidity()) {
                alert("Unesite ispravnu email adresu!");
                return;
            }

            const successMessage = document.createElement("p");

            successMessage.textContent = "Hvala " + name.value + "! Vaša poruka je uspešno pripremljena.";

            successMessage.classList.add("success-message");

            const oldMessage = contactForm.querySelector(".success-message");

            if (oldMessage) {
                oldMessage.remove();
            }

            contactForm.appendChild(successMessage);

            contactForm.reset();

        });

    }

    // IMAGE LAZY LOADING

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {
        image.loading = "lazy";
    });

});
