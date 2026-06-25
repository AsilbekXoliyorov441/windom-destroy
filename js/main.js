let progress = 0;
const bar = document.getElementById("progressBar");

const interval = setInterval(() => {
    progress += 2;
    bar.style.width = progress + "%";

    if (progress >= 100) {
        clearInterval(interval);

        setTimeout(() => {
            const loader = document.getElementById("loader");

            loader.style.opacity = "0";
            loader.style.transition = "1s";

            setTimeout(() => {
                loader.remove();
            }, 1000);
        }, 300);
    }
}, 40);