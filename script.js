
// =========================================
// STEP 1: MOBILE NAVIGATION MENU
// =========================================

const menu = document.querySelector('#menu-button');

const navigation = document.querySelector('#navigation');


// Close the mobile menu

function closeMenu() {

    navigation.classList.remove('open');

    menu.setAttribute('aria-expanded', 'false');

}


// Open and close the mobile menu

menu.addEventListener('click', () => {

    const isOpen = navigation.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(isOpen));

});


// Close the menu using the Escape key

document.addEventListener('keydown', event => {

    if (event.key === 'Escape' &&
        navigation.classList.contains('open')) {

        closeMenu();

        menu.focus();

    }

});


// Close the menu when a navigation link is clicked

navigation.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', closeMenu);

});


// =========================================
// STEP 2: LIVE SERVICE SEARCH
// =========================================

const search = document.querySelector('#service-search');

const services = document.querySelectorAll('.service');

const serviceCount = document.querySelector('#service-count');

const noServices = document.querySelector('#no-services');

const clearSearch = document.querySelector('#clear-search');


// Create the search function

function filterServices() {

    const query = search.value.trim().toLowerCase();

    let count = 0;


    services.forEach(service => {

        const match = service.textContent
            .toLowerCase()
            .includes(query);

        service.hidden = !match;

        if (match) {

            count++;

        }

    });


    serviceCount.textContent = `${count} service(s) found`;

    noServices.hidden = count !== 0;

}


// Search automatically when the user types

search.addEventListener('input', filterServices);


// =========================================
// STEP 3: RESET SEARCH AND RESULTS COUNTER
// =========================================

clearSearch.addEventListener('click', () => {

    search.value = '';

    filterServices();

    search.focus();

});

filterServices();


// =========================================
// STEP 4: TASK-FIRST DASHBOARD INTERACTIONS
// =========================================

const tasks = document.querySelectorAll('.task[data-search]');


tasks.forEach(task => {

    task.addEventListener('click', () => {

        const keyword = task.dataset.search;

        search.value = keyword;

        filterServices();

    });

});


// =========================================
// STEP 5: EVENT AVAILABILITY FILTERING
// =========================================

const availableOnly = document.querySelector('#available-only');

const events = document.querySelectorAll('.event');

const eventCount = document.querySelector('#event-count');


// Create the event filtering function

function filterEvents() {

    let count = 0;


    events.forEach(event => {

        const isAvailable = event.dataset.available === 'true';

        event.hidden = availableOnly.checked && !isAvailable;

        if (!event.hidden) {

            count++;

        }

    });


    eventCount.textContent = `${count} event(s) found`;

}


// Filter events when the checkbox changes

availableOnly.addEventListener('change', filterEvents);

filterEvents();


// =========================================
// STEP 6: EVENT SELECTION AND BOOKING
// =========================================

const booking = document.querySelector('#booking-form');

const eventSelect = document.querySelector('#event');

const eventDetails = document.querySelector('#event-details');

const registerButtons = document.querySelectorAll('[data-event]');


// Display the selected event details

function showDetails() {

    const selectedOption = eventSelect.selectedOptions[0];

    eventDetails.textContent =
        selectedOption?.dataset.details || '';

}


// Automatically select an event

registerButtons.forEach(button => {

    button.addEventListener('click', () => {

        const selectedEvent = button.dataset.event;

        eventSelect.value = selectedEvent;

        showDetails();

    });

});


// Update the selected event details

eventSelect.addEventListener('change', showDetails);


// Clear event details after resetting the form

booking.addEventListener('reset', () => {

    setTimeout(showDetails, 0);

});

showDetails();


// =========================================
// STEP 7: BOOKING FORM VALIDATION
// =========================================

// Select booking input fields

const fullName = document.querySelector('#full-name');

const email = document.querySelector('#email');


// Select error message elements

const eventError = document.querySelector('#event-error');

const nameError = document.querySelector('#name-error');

const emailError = document.querySelector('#email-error');


// Disable default browser validation messages

booking.noValidate = true;


// Create a reusable error function

function showError(field, errorElement, message) {

    errorElement.textContent = message;

    errorElement.hidden = !message;

    field.setAttribute(
        'aria-invalid',
        String(Boolean(message))
    );

}


// Create the booking validation function

function validateBooking() {

    let isValid = true;

    let firstInvalid = null;


    // Validate the selected event

    const selectedOption = eventSelect.selectedOptions[0];

    if (!eventSelect.value ||
        !selectedOption ||
        selectedOption.disabled) {

        showError(
            eventSelect,
            eventError,
            'Please choose an available event.'
        );

        isValid = false;

        firstInvalid = eventSelect;

    } else {

        showError(eventSelect, eventError, '');

    }


    // Validate the full name

    if (fullName.value.trim() === '') {

        showError(
            fullName,
            nameError,
            'Please enter your full name.'
        );

        isValid = false;

        if (!firstInvalid) {

            firstInvalid = fullName;

        }

    } else {

        showError(fullName, nameError, '');

    }


    // Validate the email address

    if (email.value.trim() === '' ||
        !email.validity.valid) {

        showError(
            email,
            emailError,
            'Please enter a valid email address.'
        );

        isValid = false;

        if (!firstInvalid) {

            firstInvalid = email;

        }

    } else {

        showError(email, emailError, '');

    }


    // Focus on the first invalid field

    if (firstInvalid) {

        firstInvalid.focus();

    }

    return isValid;

}


// Clear validation errors when the form is reset

booking.addEventListener('reset', () => {

    showError(eventSelect, eventError, '');

    showError(fullName, nameError, '');

    showError(email, emailError, '');

});


// =========================================
// STEP 8: REGISTRATION CONFIRMATION
// =========================================

// Select confirmation elements

const bookingPanel = document.querySelector('#booking-panel');

const confirmation = document.querySelector('#confirmation');

const confirmedEvent = document.querySelector('#confirmed-event');


// Create registration confirmation function

function confirmBooking() {

    // Get the selected event

    const selectedOption = eventSelect.selectedOptions[0];


    // Get the event name and details

    const eventName = selectedOption.textContent.trim();

    const details = selectedOption.dataset.details || '';


    // Display the selected event information

    confirmedEvent.textContent =
        `${eventName} — ${details}`;


    // Clear personal information from the form

    booking.reset();


    // Hide the booking form

    bookingPanel.hidden = true;


    // Show the confirmation message

    confirmation.hidden = false;


    // Move keyboard focus to the confirmation

    confirmation.focus();

}


// Handle booking form submission

booking.addEventListener('submit', event => {

    event.preventDefault();


    // Stop if validation fails

    if (!validateBooking()) {

        return;

    }


    // Display registration confirmation

    confirmBooking();

});


// Allow users to register for another event

function openBooking() {

    confirmation.hidden = true;

    bookingPanel.hidden = false;

}


// Reopen the booking form when Register is clicked

registerButtons.forEach(button => {

    button.addEventListener('click', openBooking);

});


// Reopen the booking form from the navigation menu

navigation.querySelector('a[href="#booking"]')
    .addEventListener('click', openBooking);
