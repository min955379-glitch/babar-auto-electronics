document.addEventListener("DOMContentLoaded", () => {
    const menuLinks = document.querySelectorAll(".menu a");
    const menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) {
        menuLinks.forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.checked = false;
            });
        });
    }

    const sendBtn = document.getElementById("send-symptoms");
    const checkboxes = document.querySelectorAll(".symp-check");
    const basePhone = "923207666688";

    if (sendBtn) {
        sendBtn.addEventListener("click", () => {
            const selected = [];
            checkboxes.forEach((box) => {
                if (box.checked) {
                    selected.push("- " + box.value);
                }
            });

            let msg = "Assalam-o-Alaikum, I would like to book a car check-up.";
            if (selected.length > 0) {
                msg = "Assalam-o-Alaikum, my car has the following issue(s):\n" + selected.join("\n");
            }

            const url = "https://wa.me/" + basePhone + "?text=" + encodeURIComponent(msg);
            window.open(url, "_blank", "noopener");
        });
    }

    const stickyBar = document.querySelector(".sticky-bottom");
    const contactSection = document.getElementById("contact");

    if (stickyBar && contactSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        stickyBar.classList.add("hidden");
                    } else {
                        stickyBar.classList.remove("hidden");
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(contactSection);
    }
});