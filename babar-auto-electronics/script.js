document.addEventListener("DOMContentLoaded", () => {
    // Mobile menu close on click
    const menuLinks = document.querySelectorAll('.menu a');
    const menuToggle = document.getElementById('menu-toggle');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.checked = false;
        });
    });

    // Symptom Checklist Logic
    const sendBtn = document.getElementById('send-symptoms');
    const checkboxes = document.querySelectorAll('.symp-check');
    const basePhone = "923207666688";

    sendBtn.addEventListener('click', () => {
        let selected = [];
        checkboxes.forEach(box => {
            if (box.checked) selected.push("- " + box.value);
        });

        let msg = "Assalam-o-Alaikum, mujhe gaari ka checkup karwana hai.";
        if (selected.length > 0) {
            msg = "Assalam-o-Alaikum, meri gaari mein yeh masla hai:\n" + selected.join("\n");
        }
        
        const url = "https://wa.me/" + basePhone + "?text=" + encodeURIComponent(msg);
        window.open(url, '_blank');
    });

    // Hide sticky bottom bar near contact section
    const stickyBar = document.querySelector('.sticky-bottom');
    const contactSection = document.getElementById('contact');
    
    if (stickyBar && contactSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    stickyBar.classList.add('hidden');
                } else {
                    stickyBar.classList.remove('hidden');
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(contactSection);
    }
});
