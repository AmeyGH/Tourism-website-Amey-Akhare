function removeall() {
    $(".cir_border").css("border", "none");
}

if (window.screen.width <= 1130) {
    $("#sec").on("click", function () {
        removeall();
        $("#sec").css("border", "2px solid whitesmoke");
        $("#sec").css("border-radius", "20px");
    });
    $("#pri").on("click", function () {
        removeall();
        $("#pri").css("border", "2px solid whitesmoke");
        $("#pri").css("border-radius", "20px");
    });
    $("#tri").on("click", function () {
        removeall();
        $("#tri").css("border", "2px solid whitesmoke");
        $("#tri").css("border-radius", "20px");
    });
    $("#quad").on("click", function () {
        removeall();
        $("#quad").css("border", "2px solid whitesmoke");
        $("#quad").css("border-radius", "20px");
    });
    $("#quint").on("click", function () {
        removeall();
        $("#quint").css("border", "2px solid whitesmoke");
        $("#quint").css("border-radius", "20px");
    });
    $("#hex").on("click", function () {
        removeall();
        $("#hex").css("border", "2px solid whitesmoke");
        $("#hex").css("border-radius", "20px");
    });
    $("#hept").on("click", function () {
        removeall();
        $("#hept").css("border", "2px solid whitesmoke");
        $("#hept").css("border-radius", "20px");
    });
}

$("#about").on("mouseover", function () {
    introAboutLogoTransition();
});

$("input").on("change", function () {
    $("body").toggleClass("blue");
});

// Light/Dark toggle
const checkbox = document.getElementById("checkbox");

function introAboutLogoTransition() {
    $("#about-quad").css("top", "70%");
    $("#about-quad").css("opacity", "1");
}

function checkDarkMode() {
    if (
        localStorage.getItem("tourism_website_darkmode") !== null &&
        localStorage.getItem("tourism_website_darkmode") === "true"
    ) {
        document.body.classList.add("dark");
        if (checkbox) {
            checkbox.checked = true;
        }
    }
}
checkDarkMode();

if (checkbox) {
    checkbox.addEventListener("change", () => {
        document.body.classList.toggle("dark");
        document.body.classList.contains("dark")
            ? localStorage.setItem("tourism_website_darkmode", true)
            : localStorage.setItem("tourism_website_darkmode", false);
    });
}

// scroll button

let mybutton = document.getElementById("upbtn");

window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (mybutton) {
        if (
            document.body.scrollTop > 20 ||
            document.documentElement.scrollTop > 20
        ) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    }
}
function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

// Update Navbar While Scrolling
function updateNav() {
    const navLinks = document.querySelectorAll(".nav-links li a");
    const scrollPos = window.scrollY || document.documentElement.scrollTop;
    
    let activeLink = null;
    
    // If we are at the bottom of the page, highlight the last link (Contact)
    if (window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 50) {
        const validLinks = Array.from(navLinks).filter(link => {
            const id = link.getAttribute("href");
            return id && id.startsWith("#") && document.querySelector(id);
        });
        if (validLinks.length > 0) {
            activeLink = validLinks[validLinks.length - 1];
        }
    } else {
        navLinks.forEach((link) => {
            const id = link.getAttribute("href");
            if (id && id.startsWith("#")) {
                const section = document.querySelector(id);
                if (section) {
                    const top = section.offsetTop - 120; // offset to trigger active state comfortably early
                    const height = section.offsetHeight;
                    if (scrollPos >= top && scrollPos < top + height) {
                        activeLink = link;
                    }
                }
            }
        });
    }

    if (activeLink) {
        navLinks.forEach((link) => link.classList.remove("active"));
        activeLink.classList.add("active");
    }
}

window.addEventListener("scroll", updateNav);

// Trigger check on page load for hash navigation (e.g. #about)
window.addEventListener("DOMContentLoaded", () => {
    if (window.location.hash === "#about") {
        introAboutLogoTransition();
    }
    
    // Close mobile menu when links are clicked
    document.querySelectorAll(".nav-links li a").forEach(link => {
        link.addEventListener("click", () => {
            const navlinks = document.querySelector(".nav-links");
            if (navlinks) {
                navlinks.classList.remove("mobile-menu");
            }
        });
    });
});
