
// =========================================
// STEP 1: MOBILE NAVIGATION MENU
// =========================================

// Select HTML elements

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

// Select the search input and service cards

const search = document.querySelector('#service-search');

const services = document.querySelectorAll('.service');


// Select search feedback elements

const serviceCount = document.querySelector('#service-count');

const noServices = document.querySelector('#no-services');

const clearSearch = document.querySelector('#clear-search');


// Create the search function

function filterServices() {

    const query = search.value.trim().toLowerCase();

    let count = 0;


    // Check every service card

    services.forEach(service => {

        const match = service.textContent
            .toLowerCase()
            .includes(query);


        // Hide services that do not match

        service.hidden = !match;


        // Count matching services

        if (match) {

            count++;

        }

    });


    // Display the number of matching services

    serviceCount.textContent = `${count} service(s) found`;


    // Display a message when no services match

    noServices.hidden = count !== 0;

}


// Search automatically when the user types

search.addEventListener('input', filterServices);


// =========================================
// STEP 3: RESET SEARCH AND RESULTS COUNTER
// =========================================

// Reset the search box

clearSearch.addEventListener('click', () => {

    search.value = '';

    filterServices();

    search.focus();

});


// Display all matching services on page load

filterServices();


// =========================================
// STEP 4: TASK-FIRST DASHBOARD INTERACTIONS
// =========================================

// Select dashboard cards with data-search

const tasks = document.querySelectorAll('.task[data-search]');


// Add click functionality to each task card

tasks.forEach(task => {

    task.addEventListener('click', () => {

        // Get the search keyword from the task

        const keyword = task.dataset.search;


        // Insert the keyword into the search box

        search.value = keyword;


        // Display matching services

        filterServices();

    });

});


// =========================================
// STEP 5: EVENT AVAILABILITY FILTERING
// =========================================

// Select the event filter checkbox

const availableOnly = document.querySelector('#available-only');


// Select all event cards

const events = document.querySelectorAll('.event');


// Select the event counter

const eventCount = document.querySelector('#event-count');


// Create the event filtering function

function filterEvents() {

    let count = 0;


    // Check every event card

    events.forEach(event => {

        const isAvailable = event.dataset.available === 'true';


        // Hide fully booked events when checked

        event.hidden = availableOnly.checked && !isAvailable;


        // Count visible events

        if (!event.hidden) {

            count++;

        }

    });


    // Display the number of visible events

    eventCount.textContent = `${count} event(s) found`;

}


// Filter events when the checkbox changes

availableOnly.addEventListener('change', filterEvents);


// Display events when the page loads

filterEvents();
