
// =================================
// 1. WAIT FOR THE WEBSITE TO LOAD
// =================================

document.addEventListener("DOMContentLoaded", function () {


    // =================================
    // 2. MOBILE NAVIGATION MENU
    // =================================

    const menuButton = document.getElementById("menu-button");
    const navigation = document.getElementById("navigation");

    function closeMenu() {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "Menu ☰";

    }

    menuButton.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", isOpen);

        menuButton.textContent = isOpen
            ? "Close ✕"
            : "Menu ☰";

    });


    // =================================
    // 3. ACTIVE NAVIGATION LINKS
    // =================================

    const navLinks = navigation.querySelectorAll("a");

    function updateNavigation() {

        const currentSection = window.location.hash || "#home";

        navLinks.forEach(function (link) {

            if (link.getAttribute("href") === currentSection) {

                link.setAttribute("aria-current", "location");

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMenu();

        });

    });

    window.addEventListener("hashchange", updateNavigation);

    updateNavigation();


    // Close menu when Escape is pressed

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            navigation.classList.contains("open")) {

            closeMenu();

            menuButton.focus();

        }

    });


    // =================================
    // 4. SERVICE SEARCH FUNCTION
    // =================================

    const searchInput = document.getElementById("service-search");

    const services = document.querySelectorAll(".service");

    const serviceCount = document.getElementById("service-count");

    const noServices = document.getElementById("no-services");

    const clearSearch = document.getElementById("clear-search");


    function filterServices() {

        const searchText = searchInput.value
            .toLowerCase()
            .trim();

        let visibleCount = 0;

        services.forEach(function (service) {

            const serviceText = service.textContent.toLowerCase();

            if (serviceText.includes(searchText)) {

                service.hidden = false;

                visibleCount++;

            } else {

                service.hidden = true;

            }

        });

        serviceCount.textContent =
            visibleCount + " of " + services.length + " services found";

        noServices.hidden = visibleCount !== 0;

    }


    // Search while the user is typing

    searchInput.addEventListener("input", filterServices);


    // Reset the search box

    clearSearch.addEventListener("click", function () {

        searchInput.value = "";

        filterServices();

        searchInput.focus();

    });


    // Show all services when the website opens

    filterServices();


    // =================================
    // 5. TASK-FIRST DASHBOARD BUTTONS
    // =================================

    const taskButtons = document.querySelectorAll("[data-search]");

    taskButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedService = button.dataset.search;

            searchInput.value = selectedService;

            filterServices();

        });

    });


    // Reset search when browsing all services

    document.querySelectorAll(
        'a[href="#services"]:not([data-search])'
    ).forEach(function (link) {

        link.addEventListener("click", function () {

            searchInput.value = "";

            filterServices();

        });

    });


    // =================================
    // 6. EVENT AVAILABILITY FILTER
    // =================================

    const availableOnly = document.getElementById("available-only");

    const events = document.querySelectorAll(".event");

    const eventCount = document.getElementById("event-count");


    function filterEvents() {

        let visibleEvents = 0;

        events.forEach(function (event) {

            const isAvailable = event.dataset.available === "true";

            if (availableOnly.checked && !isAvailable) {

                event.hidden = true;

            } else {

                event.hidden = false;

                visibleEvents++;

            }

        });

        eventCount.textContent =
            visibleEvents + " of " + events.length + " events shown";

    }

    availableOnly.addEventListener("change", filterEvents);

    filterEvents();


    // =================================
    // 7. BOOKING FORM VARIABLES
    // =================================

    const bookingForm = document.getElementById("booking-form");

    const bookingPanel = document.getElementById("booking-panel");

    const eventSelect = document.getElementById("event");

    const eventDetails = document.getElementById("event-details");

    const fullName = document.getElementById("full-name");

    const email = document.getElementById("email");

    const confirmation = document.getElementById("confirmation");

    const confirmedEvent = document.getElementById("confirmed-event");


    // =================================
    // 8. DISPLAY SELECTED EVENT DETAILS
    // =================================

    function showEventDetails() {

        const selectedOption = eventSelect.selectedOptions[0];

        if (eventSelect.value && selectedOption) {

            eventDetails.textContent =
                selectedOption.dataset.details || "";

        } else {

            eventDetails.textContent = "";

        }

    }

    eventSelect.addEventListener("change", showEventDetails);


    // =================================
    // 9. AUTOMATIC EVENT SELECTION
    // =================================

    const registerButtons = document.querySelectorAll("[data-event]");

    registerButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            bookingForm.reset();

            clearBookingErrors();

            const selectedEvent = button.dataset.event;

            eventSelect.value = selectedEvent;

            bookingPanel.hidden = false;

            confirmation.hidden = true;

            showEventDetails();

        });

    });


    // =================================
    // 10. DISPLAY FORM ERRORS
    // =================================

    function showError(input, errorId, message) {

        const errorElement = document.getElementById(errorId);

        errorElement.textContent = message;

        errorElement.hidden = false;

        input.setAttribute("aria-invalid", "true");

    }


    // =================================
    // 11. REMOVE FORM ERRORS
    // =================================

    function clearError(input, errorId) {

        const errorElement = document.getElementById(errorId);

        errorElement.textContent = "";

        errorElement.hidden = true;

        input.removeAttribute("aria-invalid");

    }

    function clearBookingErrors() {

        clearError(eventSelect, "event-error");

        clearError(fullName, "name-error");

        clearError(email, "email-error");

    }

    fullName.addEventListener("input", function () {

        clearError(fullName, "name-error");

    });

    email.addEventListener("input", function () {

        clearError(email, "email-error");

    });

    eventSelect.addEventListener("change", function () {

        clearError(eventSelect, "event-error");

    });


    // =================================
    // 12. BOOKING FORM VALIDATION
    // =================================

    // Use our own validation messages

    bookingForm.noValidate = true;

    bookingForm.addEventListener("submit", function (event) {

        // Stop the page from refreshing

        event.preventDefault();

        clearBookingErrors();

        let isValid = true;

        let firstInvalidField = null;


        // Check the selected event

        const selectedOption = eventSelect.selectedOptions[0];

        if (eventSelect.value === "" ||
            !selectedOption ||
            selectedOption.disabled) {

            showError(
                eventSelect,
                "event-error",
                "Please select an available event."
            );

            firstInvalidField = eventSelect;

            isValid = false;

        }


        // Check the full name

        if (fullName.value.trim() === "") {

            showError(
                fullName,
                "name-error",
                "Please enter your full name."
            );

            if (!firstInvalidField) {

                firstInvalidField = fullName;

            }

            isValid = false;

        }


        // Check the email address

        if (email.value.trim() === "" || !email.validity.valid) {

            showError(
                email,
                "email-error",
                "Please enter a valid email address."
            );

            if (!firstInvalidField) {

                firstInvalidField = email;

            }

            isValid = false;

        }


        // Stop if the form contains errors

        if (!isValid) {

            firstInvalidField.focus();

            return;

        }


        // =================================
        // 13. REGISTRATION CONFIRMATION
        // =================================

        const eventName = selectedOption.textContent.trim();

        const details = selectedOption.dataset.details || "";

        confirmedEvent.textContent =
            "Selected event: " + eventName + " — " + details;

        bookingForm.reset();

        bookingPanel.hidden = true;

        confirmation.hidden = false;

        confirmation.focus();

        confirmation.scrollIntoView({
            block: "nearest"
        });

    });


    // =================================
    // 14. RESET BOOKING FORM
    // =================================

    bookingForm.addEventListener("reset", function () {

        clearBookingErrors();

        setTimeout(showEventDetails, 0);

    });


    // Allow the user to make another booking

    document.querySelectorAll(
        'a[href="#booking"]:not([data-event])'
    ).forEach(function (link) {

        link.addEventListener("click", function () {

            if (!confirmation.hidden) {

                bookingForm.reset();

                confirmation.hidden = true;

                bookingPanel.hidden = false;

            }

        });

    });


    // =================================
    // 15. CONTACT FORM
    // =================================

    const contactForm = document.getElementById("contact-form");

    const contactName = document.getElementById("contact-name");

    const contactMessage = document.getElementById("message");

    const contactStatus = document.getElementById("contact-status");


    // Validate fields containing only spaces

    [contactName, contactMessage].forEach(function (field) {

        field.addEventListener("input", function () {

            field.setCustomValidity(
                field.value.trim() === ""
                    ? "Please complete this field."
                    : ""
            );

        });

    });


    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (contactName.value.trim() === "" ||
            contactMessage.value.trim() === "") {

            contactStatus.textContent =
                "Please complete all required fields.";

            contactStatus.hidden = false;

            return;

        }

        contactForm.reset();

        contactStatus.textContent =
            "Thank you! Your demo enquiry is complete. No message has been sent.";

        contactStatus.hidden = false;

    });


    // Hide the old confirmation when typing again

    contactForm.addEventListener("input", function () {

        contactStatus.hidden = true;

    });


    // =================================
    // 16. WEBSITE READY MESSAGE
    // =================================

    showEventDetails();

    console.log("Community Wellbeing Hub loaded successfully.");

});
