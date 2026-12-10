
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


// Create the search function

function filterServices() {

    const query = search.value.trim().toLowerCase();


    // Check every service card

    services.forEach(service => {

        const match = service.textContent
            .toLowerCase()
            .includes(query);


        // Hide services that do not match

        service.hidden = !match;

    });

}


// Search automatically when the user types

search.addEventListener('input', filterServices);


// Display matching services when the page loads

filterServices();
