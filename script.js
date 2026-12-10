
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

// Select booking elements

const booking = document.querySelector('#booking-form');

const eventSelect = document.querySelector('#event');

const eventDetails = document.querySelector('#event-details');

const registerButtons = document.querySelectorAll('[data-event]');


// Display the selected event details

function showDetails() {

    const selectedOption = eventSelect.selectedOptions[0];

    eventDetails.textContent =
        selectedOption.dataset.details || '';

}


// Select an event when Register is clicked

registerButtons.forEach(button => {

    button.addEventListener('click', () => {

        const selectedEvent = button.dataset.event;

        eventSelect.value = selectedEvent;

        showDetails();

    });

});


// Update details when the dropdown selection changes

eventSelect.addEventListener('change', showDetails);


// Clear event details when the form is reset

booking.addEventListener('reset', () => {

    setTimeout(showDetails, 0);

});


// Prevent actual submission during development

booking.addEventListener('submit', event => {

    event.preventDefault();

});


// Display initial event details

showDetails();
