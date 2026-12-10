
// COMMUNITY WELLBEING HUB
// Final JavaScript — Steps 1–10


// =========================================
// STEP 1: MOBILE NAVIGATION
// =========================================

const menu = document.querySelector('#menu-button');
const navigation = document.querySelector('#navigation');

function closeMenu() {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' &&
        navigation.classList.contains('open')) {
        closeMenu();
        menu.focus();
    }
});

navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Reset the menu when changing screen size

const mobileScreen = window.matchMedia('(max-width: 800px)');

mobileScreen.addEventListener('change', closeMenu);


// =========================================
// STEPS 2–3: LIVE SEARCH, COUNTER AND RESET
// =========================================

const search = document.querySelector('#service-search');
const services = document.querySelectorAll('.service');
const serviceCount = document.querySelector('#service-count');
const noServices = document.querySelector('#no-services');
const clearSearch = document.querySelector('#clear-search');


// Clean the search text

function normaliseText(text) {
    return text.trim().toLowerCase().replace(/\s+/g, ' ');
}


// Filter matching services

function filterServices() {

    const query = normaliseText(search.value);

    let count = 0;

    services.forEach(service => {

        const match = normaliseText(service.textContent)
            .includes(query);

        service.hidden = !match;

        if (match) count++;

    });

    serviceCount.textContent =
        `${count} ${count === 1 ? 'service' : 'services'} found`;

    noServices.hidden = count !== 0;

}


// Reset search function

function resetSearch() {

    search.value = '';

    filterServices();

}


search.addEventListener('input', filterServices);

clearSearch.addEventListener('click', () => {

    resetSearch();

    search.focus();

});


// General service links display all services

document.querySelectorAll('a[href="#services"]:not([data-search])')
    .forEach(link => {

        link.addEventListener('click', resetSearch);

    });

filterServices();


// =========================================
// STEP 4: TASK-FIRST DASHBOARD
// =========================================

const tasks = document.querySelectorAll('.task[data-search]');

tasks.forEach(task => {

    task.addEventListener('click', () => {

        search.value = task.dataset.search;

        filterServices();

    });

});


// =========================================
// STEP 5: EVENT AVAILABILITY FILTER
// =========================================

const availableOnly = document.querySelector('#available-only');
const events = document.querySelectorAll('.event');
const eventCount = document.querySelector('#event-count');


function filterEvents() {

    let count = 0;

    events.forEach(event => {

        const isAvailable =
            event.dataset.available === 'true';

        event.hidden =
            availableOnly.checked && !isAvailable;

        if (!event.hidden) count++;

    });

    eventCount.textContent =
        `${count} ${count === 1 ? 'event' : 'events'} found`;

}

availableOnly.addEventListener('change', filterEvents);

filterEvents();


// =========================================
// STEP 6: EVENT SELECTION
// =========================================

const booking = document.querySelector('#booking-form');
const eventSelect = document.querySelector('#event');
const eventDetails = document.querySelector('#event-details');
const registerButtons = document.querySelectorAll('[data-event]');


// Display selected event details

function showDetails() {

    const selectedOption = eventSelect.selectedOptions[0];

    eventDetails.textContent =
        selectedOption?.dataset.details || '';

}

eventSelect.addEventListener('change', showDetails);

showDetails();


// =========================================
// STEP 7: BOOKING VALIDATION
// =========================================

const fullName = document.querySelector('#full-name');
const email = document.querySelector('#email');

const eventError = document.querySelector('#event-error');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');

booking.noValidate = true;


// Reusable error message function

function showError(field, errorElement, message) {

    errorElement.textContent = message;

    errorElement.hidden = !message;

    field.setAttribute(
        'aria-invalid',
        String(Boolean(message))
    );

}


// Check selected event

function validEvent() {

    const option = eventSelect.selectedOptions[0];

    return Boolean(
        eventSelect.value &&
        option &&
        !option.disabled
    );

}


// Check full name

function validName() {

    return fullName.value.trim() !== '';

}


// Check email address

function validEmail() {

    return email.value.trim() !== '' &&
        email.validity.valid;

}


// Validate the complete booking form

function validateBooking() {

    const checks = [

        {
            field: eventSelect,
            error: eventError,
            valid: validEvent(),
            message: 'Please choose an available event.'
        },

        {
            field: fullName,
            error: nameError,
            valid: validName(),
            message: 'Please enter your full name.'
        },

        {
            field: email,
            error: emailError,
            valid: validEmail(),
            message: 'Please enter a valid email address.'
        }

    ];

    let firstInvalid = null;


    checks.forEach(check => {

        showError(
            check.field,
            check.error,
            check.valid ? '' : check.message
        );

        if (!check.valid && !firstInvalid) {

            firstInvalid = check.field;

        }

    });


    // Focus on the first invalid field

    if (firstInvalid) firstInvalid.focus();

    return firstInvalid === null;

}


// Remove errors when fields are corrected

eventSelect.addEventListener('change', () => {

    if (validEvent()) {

        showError(eventSelect, eventError, '');

    }

});


fullName.addEventListener('input', () => {

    if (validName()) {

        showError(fullName, nameError, '');

    }

});


email.addEventListener('input', () => {

    if (validEmail()) {

        showError(email, emailError, '');

    }

});


// Clear errors when the form is reset

booking.addEventListener('reset', () => {

    showError(eventSelect, eventError, '');

    showError(fullName, nameError, '');

    showError(email, emailError, '');

    setTimeout(showDetails, 0);

});


// =========================================
// STEP 8: REGISTRATION CONFIRMATION
// =========================================

const bookingPanel = document.querySelector('#booking-panel');
const confirmation = document.querySelector('#confirmation');
const confirmedEvent = document.querySelector('#confirmed-event');


// Reopen the booking form

function openBooking() {

    confirmation.hidden = true;

    confirmedEvent.textContent = '';

    bookingPanel.hidden = false;

}


// Automatically select the event

registerButtons.forEach(button => {

    button.addEventListener('click', () => {

        openBooking();

        eventSelect.value = button.dataset.event;

        showDetails();

        if (validEvent()) {

            showError(eventSelect, eventError, '');

        }

    });

});


// Reopen booking from navigation

navigation.querySelector('a[href="#booking"]')
    .addEventListener('click', openBooking);


// Restore the form when returning to events

confirmation.querySelector('a[href="#events"]')
    .addEventListener('click', openBooking);


// Confirm successful registration

function confirmBooking() {

    const selectedOption = eventSelect.selectedOptions[0];

    const eventName = selectedOption.textContent.trim();

    const details = selectedOption.dataset.details || '';


    // Display event information

    confirmedEvent.textContent =
        `${eventName} — ${details}`;


    // Clear personal information

    booking.reset();


    // Hide booking and display confirmation

    bookingPanel.hidden = true;

    confirmation.hidden = false;


    // Move keyboard focus to confirmation

    confirmation.focus();

}


// Handle booking submission

booking.addEventListener('submit', event => {

    event.preventDefault();

    if (validateBooking()) {

        confirmBooking();

    }

});


// =========================================
// STEP 9: CONTACT FORM
// =========================================

const contactForm = document.querySelector('#contact-form');
const contactName = document.querySelector('#contact-name');
const contactEmail = document.querySelector('#contact-email');
const contactMessage = document.querySelector('#message');
const contactStatus = document.querySelector('#contact-status');

contactForm.noValidate = true;

contactStatus.tabIndex = -1;


// Validate contact form fields

function validateContact() {

    contactName.setCustomValidity(
        contactName.value.trim()
        ? ''
        : 'Please enter your full name.'
    );


    // Check email

    contactEmail.setCustomValidity('');

    if (!contactEmail.value.trim() ||
        !contactEmail.validity.valid) {

        contactEmail.setCustomValidity(
            'Please enter a valid email address.'
        );

    }


    // Check message

    contactMessage.setCustomValidity(
        contactMessage.value.trim()
        ? ''
        : 'Please enter your message.'
    );

    return contactForm.reportValidity();

}


// Handle contact form submission

contactForm.addEventListener('submit', event => {

    event.preventDefault();

    contactStatus.hidden = true;

    if (!validateContact()) return;


    // Clear form fields

    contactForm.reset();


    // Display successful message

    contactStatus.hidden = false;

    contactStatus.textContent =
        'Thank you! Your demonstration message was completed successfully. No information has been sent or stored.';


    // Move focus to confirmation

    contactStatus.focus();

});


// Clear validation messages when users edit fields

contactForm.querySelectorAll('input, textarea')
    .forEach(field => {

        field.addEventListener('input', () => {

            field.setCustomValidity('');

            contactStatus.hidden = true;

        });

    });


// =========================================
// STEP 10: FINAL IMPROVEMENTS
// =========================================

// Final refinements are integrated above.
// No backend, network submission or persistent storage is used.


// END OF JAVASCRIPT
