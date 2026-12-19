
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#siteSearch");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const query = searchInput.value.trim().toLowerCase();

    if (!query) return;

    const targets = [
        ...document.querySelectorAll(
            "main h1, main h2, main h3, main p, main a"
        )
    ];

    const match = targets.find((element) =>
        element.textContent.toLowerCase().includes(query)
    );

    if (match) {
        match.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    } else {
        searchInput.setCustomValidity("ไม่พบข้อมูลที่ค้นหา");
        searchInput.reportValidity();
        searchInput.setCustomValidity("");
    }
});


// ACTIVE NAVIGATION

const navLinks = [
    ...document.querySelectorAll(".nav-link")
];

const sections = [
    ...document.querySelectorAll("main section[id]")
];

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === `#${entry.target.id}`
            );

        });

    });

}, {
    threshold: 0.45
});

sections.forEach((section) => {
    observer.observe(section);
});
