/*
    DECO1400 Website Implementation
    Main JavaScript file: js/script.js
    Purpose: behaviour / interactivity

    JavaScript interactions included:
    1. Mobile navigation menu
    2. Active navigation link
    3. Achievement card deck
    4. Contact form validation
*/

/*
    Main setup:
    This code waits until the HTML document is ready before running the JavaScript.
    It adds a "js" class to the body, then starts all interactive features used across the website.
*/
document.addEventListener("readystatechange", function(event) {
    if(event.target.readyState == "interactive") {
        document.body.classList.add("js");

        setupMobileMenu();
        markActivePage();
        setupAchievementDeck();
        setupContactForm();
    }
});

/*
    Function: setupMobileMenu
    What it does: Opens and closes the navigation menu when the Menu button is clicked.
    Where it is used: The shared header on all HTML pages.
    What it affects: The .menu-toggle button, the .site-nav menu, and the aria-expanded value for accessibility.
*/
function setupMobileMenu() {
    const menuButton = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");

    if(menuButton && siteNav) {
        menuButton.addEventListener("click", function() {
            siteNav.classList.toggle("open");

            if(siteNav.classList.contains("open")) {
                menuButton.textContent = "Close";
                menuButton.setAttribute("aria-expanded", "true");
            } else {
                menuButton.textContent = "Menu";
                menuButton.setAttribute("aria-expanded", "false");
            }
        });
    }
}

/*
    Function: markActivePage
    What it does: Finds the current page and highlights the matching navigation link.
    Where it is used: The shared navigation menu on all HTML pages.
    What it affects: Adds the "active" class to the correct .site-nav link.
*/
function markActivePage() {
    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".site-nav a");

    for(const link of navLinks) {
        const linkPage = link.getAttribute("href");

        if(linkPage == currentPage || (currentPage == "" && linkPage == "index.html")) {
            link.classList.add("active");
        }
    }
}

/*
    Function: setupAchievementDeck
    What it does: Creates the interactive achievement card deck.
    Where it is used: achievements.html.
    What it affects: The achievement cards, the card order, and the achievement detail text beside the cards.
*/
function setupAchievementDeck() {
    const cards = Array.from(document.querySelectorAll(".achievement-card"));
    const title = document.querySelector("#achievement-title");
    const category = document.querySelector("#achievement-category");
    const summary = document.querySelector("#achievement-summary");
    const details = document.querySelector("#achievement-details");
    const where = document.querySelector("#achievement-where");
    const when = document.querySelector("#achievement-when");
    const who = document.querySelector("#achievement-who");

    let activeIndex = 0;

    /*
        Achievement data:
        This array stores the text shown in the achievement detail panel.
        Each object matches one card in the achievement deck.
    */
    const achievementData = [
        {
            title: "Best Project Award — Smart Parking",
            category: "Innovation and Engineering",
            summary: "Recognised for delivering a strong final year engineering project with practical impact.",
            details: "This capstone project connected physical parking infrastructure to a cloud application. It combined Android Studio, Firebase, microcontrollers, and ultrasonic sensors to support real-time parking lot availability.",
            where: "German-Malaysian Institute",
            when: "August 2024",
            who: "Project Lead & Operations Coordinator"
        },
        {
            title: "MARA IESP Sponsorship — Recipient",
            category: "Recognition and Trust",
            summary: "Awarded a sponsorship by Majlis Amanah Rakyat to pursue Cyber Security at UQ.",
            details: "This sponsorship represents academic trust and future responsibility. It supports my goal of contributing to Malaysia's digital infrastructure and cybersecurity capability.",
            where: "Malaysia / Australia",
            when: "February 2025 - November 2026",
            who: "Majlis Amanah Rakyat"
        },
        {
            title: "EXCO — PSSGM-GMI",
            category: "Leadership and Execution",
            summary: "Served as an EXCO member across training, competition, and performance divisions.",
            details: "This role involved planning cultural and martial arts events, coordinating people, and managing responsibilities under pressure.",
            where: "Kuala Lumpur, Malaysia",
            when: "July 2022 - November 2023",
            who: "Program and Event Coordinator"
        },
        {
            title: "Academic Tutor — University of Queensland",
            category: "Teaching and Mentorship",
            summary: "Appointed as an Academic Tutor supporting undergraduate software innovation students.",
            details: "This role develops my communication, mentoring, and teaching skills while helping students understand technical and design concepts more clearly.",
            where: "University of Queensland",
            when: "July 2025 - Present",
            who: "Tutor"
        },
        {
            title: "Internship — PETRONAS Digital",
            category: "Exposure and Growth",
            summary: "Worked on enterprise software and data-related tasks in a real corporate environment.",
            details: "I used OutSystems, Excel, Power Query, and Power BI to support internal process improvement and data visualisation.",
            where: "PETRONAS Digital",
            when: "January 2024 - May 2024",
            who: "Software Intern"
        }
    ];

    /*
        Function: advanceAchievement
        What it does: Moves to the next achievement card.
        Where it is used: Inside setupAchievementDeck when the active card is clicked or selected with keyboard.
        What it affects: The activeIndex value and the visible achievement details.
    */
    function advanceAchievement() {
        activeIndex = activeIndex + 1;

        if(activeIndex >= cards.length) {
            activeIndex = 0;
        }

        updateDeck();
    }

    /*
        Function: updateDeck
        What it does: Updates card positions and updates the text shown in the detail panel.
        Where it is used: Inside setupAchievementDeck after the active achievement changes.
        What it affects: data-position attributes, keyboard access, card styling, and achievement detail text.
    */
    function updateDeck() {
        for(let i = 0; i < cards.length; i++) {
            let position = i - activeIndex;

            if(position < 0) {
                position = position + cards.length;
            }

            const card = cards[i];
            card.setAttribute("data-position", position);

            if(position === 0) {
                card.setAttribute("tabindex", "0");
                card.setAttribute("role", "button");
                card.setAttribute("aria-label", "View Achievement — press Enter or Space to advance");
                card.classList.add("active-card");
            } else {
                card.removeAttribute("tabindex");
                card.removeAttribute("role");
                card.removeAttribute("aria-label");
                card.classList.remove("active-card");
            }
        }

        if(title && category && summary && details && where && when && who) {
            const data = achievementData[activeIndex];

            title.textContent = data.title;
            category.textContent = data.category;
            summary.textContent = data.summary;
            details.textContent = data.details;
            where.textContent = data.where;
            when.textContent = data.when;
            who.textContent = data.who;
        }
    }

    /*
        Card events:
        These events let users move through achievements using either mouse click or keyboard.
        Only the front card can activate the next achievement.
    */
    cards.forEach(function(card) {
        card.addEventListener("click", function() {
            if(card.getAttribute("data-position") === "0") {
                advanceAchievement();
            }
        });

        card.addEventListener("keydown", function(event) {
            if(card.getAttribute("data-position") === "0" && (event.key === "Enter" || event.key === " " || event.key === "Spacebar")) {
                event.preventDefault();
                advanceAchievement();
            }
        });
    });

    if(cards.length > 0) {
        updateDeck();
    }
}

/*
    Function: setupContactForm
    What it does: Checks the contact form before allowing the success message to appear.
    Where it is used: contact.html.
    What it affects: The name, email, message, error messages, and final form result message.
*/
function setupContactForm() {
    const contactForm = document.querySelector("#contact-form");

    if(contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const nameInput = document.querySelector("#name");
            const emailInput = document.querySelector("#email");
            const messageInput = document.querySelector("#message");

            const nameError = document.querySelector("#name-error");
            const emailError = document.querySelector("#email-error");
            const messageError = document.querySelector("#message-error");
            const formResult = document.querySelector("#form-result");

            let formIsValid = true;

            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";
            formResult.textContent = "";

            if(nameInput.value.trim() == "") {
                nameError.textContent = "Please enter your full name.";
                formIsValid = false;
            }

            if(emailInput.value.trim() == "") {
                emailError.textContent = "Please enter your email address.";
                formIsValid = false;
            } else if(!emailInput.value.includes("@")) {
                emailError.textContent = "Please enter a valid email address.";
                formIsValid = false;
            }

            if(messageInput.value.trim() == "") {
                messageError.textContent = "Please enter your message.";
                formIsValid = false;
            }

            if(formIsValid) {
                formResult.textContent = "Message sent. Thank you for reaching out.";
                contactForm.reset();
            }
        });
    }
}