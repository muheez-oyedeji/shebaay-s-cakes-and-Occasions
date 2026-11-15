const treatsContainer = document.querySelector(".treats-container");
const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal");
             observer.unobserve(entry.target);
        }
    });}, { threshold: 0.2
        
});
observer.observe(treatsContainer);
