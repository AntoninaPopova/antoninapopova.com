
document.addEventListener("DOMContentLoaded", function () {

    initialiseMobileNavigation();
    initialiseNotebookFilters();

});


/* --------------------------------------------------
   MOBILE NAVIGATION
-------------------------------------------------- */

function initialiseMobileNavigation() {

    const menuToggle = document.querySelector(".menu-toggle");
    const siteNav = document.querySelector(".site-nav");
    const navLinks = document.querySelectorAll(".site-nav a");

    if (!menuToggle || !siteNav) {
        return;
    }


    menuToggle.addEventListener("click", function () {

        siteNav.classList.toggle("open");

        const isOpen = siteNav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            siteNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");

        });

    });

}


/* --------------------------------------------------
   NOTEBOOK FILTERS
-------------------------------------------------- */

function initialiseNotebookFilters() {

    const notebook = document.querySelector("#notebook");

    if (!notebook) {
        return;
    }

    const filterGroup = notebook.querySelector(".notebook-filters");

    const filters = notebook.querySelectorAll(".notebook-filter");

    const entries = notebook.querySelectorAll(".notebook-entry");

    const emptyMessage = notebook.querySelector(".notebook-empty");

    if (!filterGroup || !filters.length || !emptyMessage) {
        return;
    }


    function applyFilter(selectedCategory) {

        let visibleCount = 0;


        // Update the active filter

        filters.forEach(function (filter) {

            const isActive =
                filter.dataset.filter === selectedCategory;

            filter.classList.toggle("active", isActive);

            filter.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        // Show or hide publications

        entries.forEach(function (entry) {

            const matchesCategory =
                selectedCategory === "all" ||
                entry.dataset.category === selectedCategory;

            entry.hidden = !matchesCategory;

            if (matchesCategory) {
                visibleCount++;
            }

        });


        // Display the empty category message

        emptyMessage.hidden = visibleCount !== 0;

    }


    // Listen for filter selection

    filters.forEach(function (filter) {

        filter.addEventListener("click", function () {

            applyFilter(filter.dataset.filter);

        });

    });


    // Initialise the Notebook

    applyFilter("all");

    filterGroup.hidden = false;

}
