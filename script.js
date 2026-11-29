const treatsContainer = document.querySelector(".treats-container");
if (treatsContainer) {
const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
             observer.unobserve(entry.target);
        }
    });}, { threshold: 0.2
        
});
observer.observe(treatsContainer);
}
const productsContainer = document.querySelectorAll(".products-container");

if (productsContainer.length > 0) {

    const cakeObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                console.log("Birthday cakes section detected!");

                entry.target.classList.add("reveal");

                cakeObserver.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.2
    });

    productsContainer.forEach((container) => {
    cakeObserver.observe(container);
});
}
const categoryHeadings = document.querySelectorAll(".menu-category h2");

if (categoryHeadings.length > 0) {
    const headingObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("heading-reveal");
                headingObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5
    });

    categoryHeadings.forEach((heading) => {
        headingObserver.observe(heading);
    });
}
const aboutImage = document.querySelector(".about-image");

if (aboutImage) {
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal");
                document.querySelector(".about-content")?.classList.add("reveal");
                aboutObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    aboutObserver.observe(aboutImage);
}
