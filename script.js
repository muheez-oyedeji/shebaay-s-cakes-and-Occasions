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
const productsContainer = document.querySelector(".products-container");

if (productsContainer) {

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

    cakeObserver.observe(productsContainer);
}
const descriptions = document.querySelectorAll(".product-card p");

descriptions.forEach((paragraph) => {

    const words = paragraph.textContent.split(" ");

    const animatedText = words.map((word) => {

        const letters = word.split("");

        const animatedWord = letters.map((letter) => {
            return `<span>${letter}</span>`;
        });

        return animatedWord.join("") + " ";

    });

    paragraph.innerHTML = animatedText.join("");

});