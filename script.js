const head = document.querySelector(".head");
const details = document.querySelector(".details");
const headarr = Array.from(head.children);
const detailsarr = Array.from(details.children);

headarr.forEach((el, ind) => {
    el.addEventListener("click", () => {
        headarr.forEach((e, i) => {
            if (ind == i) {
                e.classList.add("active");
                detailsarr[i].classList.add("active");
            } else {
                e.classList.remove("active");
                detailsarr[i].classList.remove("active");
            }
        })
    })
})