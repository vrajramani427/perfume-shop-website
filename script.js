"use strict";

var cart = JSON.parse(localStorage.getItem("luxuryPerfumeCart") || "[]");

var productPrices = {
    "Adil Qadri": 1999,
    "Golden Essence": 1499,
    "Bellavita Fresh": 2349,
    "BLUE CHANEL": 1799,
    "Velvet Whisper": 2499,
    "Poise Parfum": 1849,
    "Calvin Klein": 2199,
    "THE MAN COMPANY": 1399
};

function showPage(pageName) {
    var pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.remove("active");
    });

    var selectedPage = document.getElementById(pageName);
    if (!selectedPage) return;

    selectedPage.classList.add("active");

    var navLinks = document.querySelectorAll("nav a");
    navLinks.forEach(function (link) {
        link.classList.remove("active-nav");
        if (link.getAttribute("onclick") === "showPage('" + pageName + "')") {
            link.classList.add("active-nav");
        }
    });

    if (pageName === "cart") renderCartItems();
    history.replaceState(null, "", "#" + pageName);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterPerfumes(category, button) {
    var cards = document.querySelectorAll(".card");

    cards.forEach(function (card) {
        var cardCategory = card.getAttribute("data-category");
        card.style.display = category === "all" || cardCategory === category ? "block" : "none";
    });

    document.querySelectorAll(".filter-btn").forEach(function (filterButton) {
        filterButton.classList.remove("active");
    });

    if (button) button.classList.add("active");
}

function buy(productName) {
    addToCart({
        name: productName,
        price: productPrices[productName] || 0
    });
}

function updateCartCount() {
    var countElement = document.getElementById("cart-count");
    if (countElement) countElement.textContent = cart.length;
}

function saveCart() {
    localStorage.setItem("luxuryPerfumeCart", JSON.stringify(cart));
}

function addToCart(product) {
    cart.push(product);
    saveCart();
    updateCartCount();
    renderCartItems();

    var cartContainer = document.getElementById("cart-items");
    if (cartContainer) {
        showPage("cart");
    } else if (!window.location.pathname.toLowerCase().endsWith("cart.html")) {
        window.location.href = "Cart.html";
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function calculateTotal() {
    return cart.reduce(function (total, item) {
        return total + item.price;
    }, 0);
}

function renderCartItems() {
    var container = document.getElementById("cart-items");
    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = '<div class="cart-empty"><div><h3>Your cart is empty</h3><p>Explore our collection and find your signature fragrance.</p><a href="Perfumes.html">Browse Perfumes</a></div></div>';
    } else {
        var images = {
            "Adil Qadri": "https://www.adilqadri.com/cdn/shop/files/EMP04227.jpg?v=1728822454&width=800",
            "Golden Essence": "https://i.pinimg.com/236x/b3/16/26/b316266e1a0f4222a1d41e746ff3e6f5.jpg",
            "Bellavita Fresh": "https://bellavitaorganic.com/cdn/shop/files/Fresh_100_ml.jpg?v=1728034537&width=800",
            "BLUE CHANEL": "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=400&q=80",
            "Velvet Whisper": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-TX3JhEYbk3pCcEYhpVoSV3ZEwlXTAEU6R7SuHXpiucDbA7h2616g7qw&s=10",
            "Poise Parfum": "https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2026/JULY/24/8Rwth4WY_86ac09bad1cd4146b308cb2d0014d70a.jpg",
            "Calvin Klein": "https://i.pinimg.com/564x/88/84/3c/88843c86bb4c074082f76bcebcdb7655.jpg",
            "THE MAN COMPANY": "https://rukminim2.flixcart.com/image/480/640/xif0q/perfume/x/i/a/100-black-edt-premium-long-lasting-perfume-for-men-eau-de-original-imahpeve3zftefjq.jpeg?q=90"
        };

        cart.forEach(function (item, index) {
            var div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML =
                '<img class="cart-item-image" src="' + (images[item.name] || "") + '" alt="' + item.name + '">' +
                '<div class="cart-item-details"><h3>' + item.name + '</h3><p>Premium Eau de Parfum</p></div>' +
                '<strong class="cart-item-price">₹' + item.price.toLocaleString("en-IN") + '</strong>' +
                '<button class="remove-btn" type="button" data-remove-index="' + index + '">Remove</button>';
            container.appendChild(div);
        });
    }

    var subtotal = calculateTotal();
    var subtotalElement = document.getElementById("cart-subtotal");
    var totalElement = document.getElementById("cart-total");
    var deliveryElement = document.getElementById("delivery-charge");
    var checkoutButton = document.getElementById("checkout-button");
    var clearButton = document.getElementById("clear-cart-button");

    if (subtotalElement) subtotalElement.textContent = "₹" + subtotal.toLocaleString("en-IN");
    if (totalElement) {
        totalElement.textContent = "₹" + subtotal.toLocaleString("en-IN");
    }
    if (deliveryElement) deliveryElement.textContent = cart.length ? "Free" : "—";
    if (checkoutButton) checkoutButton.disabled = cart.length === 0;
    if (clearButton) clearButton.style.display = cart.length ? "inline-block" : "none";
}

function clearCart() {
    if (cart.length === 0) return;

    if (confirm("Remove all products from your cart?")) {
        cart = [];
        saveCart();
        updateCartCount();
        renderCartItems();
    }
}

function checkout() {
    if (cart.length === 0) return;

    var total = calculateTotal();
    alert("Thank you! Your order of ₹" + total.toLocaleString("en-IN") + " has been received.");

    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
}

function loginUser(event) {
    event.preventDefault();

    var email = document.getElementById("login-email");
    var password = document.getElementById("login-password");
    var remember = document.getElementById("remember-login");

    if (!email || !password) return;

    email.value = email.value.trim();

    if (!email.value) {
        alert("Please enter your email address.");
        email.focus();
        return;
    }

    if (!isValidEmail(email.value)) {
        alert("Please enter a valid email address.");
        email.focus();
        return;
    }

    if (password.value.length < 6) {
        alert("Password must contain at least 6 characters.");
        password.focus();
        return;
    }

    if (remember && remember.checked) {
        localStorage.setItem("rememberedLuxuryEmail", email.value);
    } else {
        localStorage.removeItem("rememberedLuxuryEmail");
    }

    sessionStorage.setItem("luxuryLoggedInUser", email.value);
    alert("Welcome back! Login successful for " + email.value);
}

function forgotPassword(event) {
    event.preventDefault();
    var email = document.getElementById("login-email");

    if (email && email.value.trim()) {
        alert("Password reset instructions will be sent to " + email.value.trim() + ".");
    } else {
        alert("Please enter your email address first.");
        if (email) email.focus();
    }
}

function registerUser(event) {
    event.preventDefault();

    var name = document.getElementById("register-name");
    var email = document.getElementById("register-email");
    var phone = document.getElementById("register-phone");
    var password = document.getElementById("register-password");
    var confirmPassword = document.getElementById("register-confirm-password");
    var terms = document.getElementById("register-terms");

    if (!name || !email || !password) return;

    if (name.value.trim().length < 2) {
        alert("Please enter your full name.");
        name.focus();
        return;
    }

    if (phone && !isValidMobile(phone.value.trim())) {
        alert("Please enter a valid mobile number.");
        phone.focus();
        return;
    }

    if (!isValidEmail(email.value)) {
        alert("Please enter a valid email address.");
        email.focus();
        return;
    }

    if (password.value.length < 6) {
        alert("Password must contain at least 6 characters.");
        password.focus();
        return;
    }

    if (confirmPassword && password.value !== confirmPassword.value) {
        alert("Password and confirm password do not match.");
        confirmPassword.focus();
        return;
    }

    if (terms && !terms.checked) {
        alert("Please agree to the Terms & Privacy Policy.");
        terms.focus();
        return;
    }

    alert("Thank you, " + name.value.trim() + "! Your account has been registered.");
    event.currentTarget.reset();

    if (window.location.pathname.toLowerCase().endsWith("register.html")) {
        window.location.href = "Login.html";
    } else if (typeof showPage === "function") {
        showPage("login");
    }
}

function contactMessage(event) {
    if (event) event.preventDefault();

    var name = document.getElementById("contact-name");
    var email = document.getElementById("contact-email");
    var phone = document.getElementById("contact-phone");
    var subject = document.getElementById("contact-subject");
    var message = document.getElementById("contact-message");

    if (name) {
        if (name.value.trim().length < 2) {
            alert("Please enter your full name.");
            name.focus();
            return;
        }

        if (email && !isValidEmail(email.value.trim())) {
            alert("Please enter a valid email address.");
            email.focus();
            return;
        }

        if (phone && phone.value.trim() && !isValidMobile(phone.value.trim())) {
            alert("Please enter a valid mobile number.");
            phone.focus();
            return;
        }

        if (message && message.value.trim().length < 10) {
            alert("Please enter a message of at least 10 characters.");
            message.focus();
            return;
        }

        var subjectText = subject ? subject.value : "General Enquiry";
        alert("Thank you, " + name.value.trim() + "! Your " + subjectText + " message has been sent.");

        var form = document.getElementById("contact-form");
        if (form) form.reset();
        return;
    }

    var contactSection = document.getElementById("contact");
    if (!contactSection) return;

    var inputs = contactSection.querySelectorAll("input, textarea");
    var emptyField = Array.from(inputs).find(function (field) {
        return !field.value.trim();
    });

    if (emptyField) {
        alert("Please fill all contact details before sending your message.");
        emptyField.focus();
        return;
    }

    alert("Thank you for contacting Luxury Perfume Shop! We will reply soon.");
    inputs.forEach(function (field) { field.value = ""; });
}

function togglePassword(inputId, button) {
    var input = document.getElementById(inputId);
    if (!input || !button) return;

    var showPassword = input.type === "password";
    input.type = showPassword ? "text" : "password";
    button.textContent = showPassword ? "Hide" : "Show";
}

function initializeWebsite() {
    setupPageAnimations();
    setupHeroParallax();
    setupGalleryAutoplay();
    setupThemeControls();
    setupGlobalSearch();
    setupGalleryPreview();
    setupHeroSlider();

    var loginEmail = document.getElementById("login-email");
    var rememberedEmail = localStorage.getItem("rememberedLuxuryEmail");
    var rememberCheckbox = document.getElementById("remember-login");

    if (loginEmail && rememberedEmail) {
        loginEmail.value = rememberedEmail;
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    updateCartCount();
    renderCartItems();
    animateAboutStats();
    setupAccountSection();

    var hash = window.location.hash.replace("#", "");
    if (hash && document.getElementById(hash)) {
        showPage(hash);
    } else {
        showPage("home");
    }

    document.querySelectorAll(".filter-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            var category = button.textContent.toLowerCase().includes("women")
                ? "women"
                : button.textContent.toLowerCase().includes("men")
                    ? "men"
                    : "all";
            filterPerfumes(category, button);
        });
    });

    document.querySelectorAll(".family-card").forEach(function (card) {
        card.addEventListener("click", function () {
            selectFragranceFamily(card);
        });
    });

    document.addEventListener("click", function (event) {
        var removeButton = event.target.closest("[data-remove-index]");
        if (removeButton) {
            removeFromCart(Number(removeButton.getAttribute("data-remove-index")));
        }

        if (event.target.id === "clear-cart-button") {
            clearCart();
        }

        if (event.target.id === "checkout-button") {
            checkout();
        }
    });

    window.addEventListener("hashchange", function () {
        var pageName = window.location.hash.replace("#", "") || "home";
        if (document.getElementById(pageName)) showPage(pageName);
    });

    setupPageAnimations();
}

function setupAccountSection() {
    var accountSection = document.getElementById("account-status");
    if (!accountSection) return;

    var guestContent = accountSection.querySelector(".account-guest");
    var signedInContent = accountSection.querySelector(".account-signed-in");
    var emailElement = accountSection.querySelector(".account-email");
    var logoutButton = accountSection.querySelector(".account-logout");

    function renderAccountStatus() {
        var email = sessionStorage.getItem("luxuryLoggedInUser");
        guestContent.hidden = Boolean(email);
        signedInContent.hidden = !email;
        if (email) emailElement.textContent = email;
    }

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            sessionStorage.removeItem("luxuryLoggedInUser");
            renderAccountStatus();
        });
    }

    renderAccountStatus();
}

function setupThemeControls() {
    var savedTheme = localStorage.getItem("luxuryTheme") || "dark";
    document.body.classList.toggle("light-theme", savedTheme === "light");

    var header = document.querySelector("header");
    if (!header) return;

    var controls = document.createElement("div");
    controls.className = "header-controls";
    controls.innerHTML = '<button type="button" class="icon-button search-open-button" aria-label="Search">⌕</button>' +
        '<button type="button" class="theme-toggle" aria-label="Turn light theme on" aria-pressed="false"><span class="theme-icon">☾</span><span class="theme-label">Light theme: Off</span></button>' +
        '<button type="button" class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span>';

    header.appendChild(controls);

    var themeButton = controls.querySelector(".theme-toggle");
    var icon = themeButton.querySelector(".theme-icon");
    var themeLabel = controls.querySelector(".theme-label");

    function updateThemeControl(isLight) {
        icon.textContent = isLight ? "☀" : "☾";
        themeLabel.textContent = isLight ? "Light theme: On" : "Light theme: Off";
        themeButton.setAttribute("aria-label", isLight ? "Turn light theme off" : "Turn light theme on");
        themeButton.setAttribute("aria-pressed", isLight ? "true" : "false");
    }

    updateThemeControl(savedTheme === "light");

    themeButton.addEventListener("click", function () {
        var isLight = document.body.classList.toggle("light-theme");
        localStorage.setItem("luxuryTheme", isLight ? "light" : "dark");
        updateThemeControl(isLight);
    });

    var menuButton = controls.querySelector(".menu-toggle");
    var nav = header.querySelector("nav");
    menuButton.addEventListener("click", function () {
        var open = nav.classList.toggle("mobile-open");
        menuButton.classList.toggle("active", open);
        menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    });

    if (nav) {
        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("mobile-open");
                menuButton.classList.remove("active");
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }
}

function setupGlobalSearch() {
    var modal = document.createElement("div");
    modal.className = "search-modal";
    modal.innerHTML = '<div class="search-panel"><button type="button" class="search-close" aria-label="Close search">×</button><h2>Search the Website</h2><input type="search" id="global-search-input" placeholder="Search perfumes, pages or information"><div id="search-results" class="search-results"></div></div>';
    document.body.appendChild(modal);

    var openButton = document.querySelector(".search-open-button");
    var closeButton = modal.querySelector(".search-close");
    var input = modal.querySelector("#global-search-input");

    openButton.addEventListener("click", function () {
        modal.classList.add("open");
        input.focus();
    });
    closeButton.addEventListener("click", function () { modal.classList.remove("open"); });
    modal.addEventListener("click", function (event) { if (event.target === modal) modal.classList.remove("open"); });

    var searchableItems = [
        { title: "Home", text: "Luxury fragrances collection new arrivals", url: "home.html" },
        { title: "Perfumes", text: "Adil Qadri Golden Essence Bellavita Blue Chanel Velvet Whisper Poise Calvin Klein", url: "Perfumes.html" },
        { title: "Women's Collection", text: "Elegant floral romantic women's perfumes", url: "Division.html" },
        { title: "Men's Collection", text: "Bold woody fresh long lasting men's perfumes", url: "Division.html" },
        { title: "Gallery", text: "Perfume images luxury fragrance gallery", url: "Gallery.html" },
        { title: "About", text: "About Luxury Perfume Shop values journey story", url: "About.html" },
        { title: "Contact", text: "Phone email address Rajkot Gujarat store hours", url: "Contact.html" },
        { title: "Cart", text: "Shopping cart checkout order", url: "Cart.html" },
        { title: "Account", text: "My account signed in profile sign out", url: "Account.html" },
        { title: "Login", text: "Customer account sign in email password", url: "Login.html" },
        { title: "Register", text: "Create account registration phone password", url: "Register.html" }
    ];

    input.addEventListener("input", function () {
        var query = input.value.trim().toLowerCase();
        var results = modal.querySelector("#search-results");

        if (!query) {
            results.innerHTML = '<p>Start typing to search the website.</p>';
            return;
        }

        var matches = searchableItems.filter(function (item) {
            return (item.title + " " + item.text).toLowerCase().includes(query);
        });

        results.innerHTML = matches.length
            ? matches.map(function (item) { return '<a href="' + item.url + '"><strong>' + item.title + '</strong><span>' + item.text + '</span></a>'; }).join("")
            : '<p>No matching results found.</p>';
    });
}

function setupGalleryPreview() {
    var galleryImages = document.querySelectorAll(".gallery-grid img");
    if (!galleryImages.length) return;

    var lightbox = document.createElement("div");
    lightbox.className = "image-lightbox";
    lightbox.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close preview">×</button><button type="button" class="lightbox-prev" aria-label="Previous image">‹</button><img alt="Gallery preview"><button type="button" class="lightbox-next" aria-label="Next image">›</button>';
    document.body.appendChild(lightbox);

    var preview = lightbox.querySelector("img");
    var currentIndex = 0;

    function showImage(index) {
        currentIndex = (index + galleryImages.length) % galleryImages.length;
        preview.src = galleryImages[currentIndex].src;
        preview.alt = galleryImages[currentIndex].alt;
    }

    galleryImages.forEach(function (image, index) {
        image.style.cursor = "zoom-in";
        image.addEventListener("click", function () {
            showImage(index);
            lightbox.classList.add("open");
        });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () { lightbox.classList.remove("open"); });
    lightbox.querySelector(".lightbox-prev").addEventListener("click", function () { showImage(currentIndex - 1); });
    lightbox.querySelector(".lightbox-next").addEventListener("click", function () { showImage(currentIndex + 1); });
    lightbox.addEventListener("click", function (event) { if (event.target === lightbox) lightbox.classList.remove("open"); });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("open")) return;
        if (event.key === "Escape") lightbox.classList.remove("open");
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
}

function setupHeroSlider() {
    var galleryImages = document.querySelectorAll(".gallery-grid img");
    if (!galleryImages.length) return;

    var slider = galleryImages[0].closest(".gallery-grid");
    if (!slider || document.querySelector(".gallery-slider-controls")) return;

    var controls = document.createElement("div");
    controls.className = "gallery-slider-controls";
    controls.innerHTML = '<button type="button" class="slider-prev" aria-label="Previous gallery image">‹</button><button type="button" class="slider-next" aria-label="Next gallery image">›</button>';
    slider.parentNode.insertBefore(controls, slider.nextSibling);

    var index = 0;
    function preview(indexValue) {
        index = (indexValue + galleryImages.length) % galleryImages.length;
        galleryImages.forEach(function (image, imageIndex) {
            image.classList.toggle("slider-highlight", imageIndex === index);
        });
    }

    controls.querySelector(".slider-prev").addEventListener("click", function () { preview(index - 1); });
    controls.querySelector(".slider-next").addEventListener("click", function () { preview(index + 1); });
    preview(0);
}

function setupPageAnimations() {
    document.body.classList.add("js-ready");

    var targets = document.querySelectorAll(
        ".hero-inner, .section-heading, .card, .featured-grid article, .collection-card, " +
        ".division-feature, .family-card, .values-grid article, .journey-grid article, " +
        ".brand-story, .contact-layout, .cart-layout, .auth-layout, .home-features article"
    );

    targets.forEach(function (element) {
        element.classList.add("reveal-element");
    });

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        targets.forEach(function (element) { observer.observe(element); });
    } else {
        targets.forEach(function (element) { element.classList.add("revealed"); });
    }

    var backToTop = document.createElement("button");
    backToTop.type = "button";
    backToTop.className = "back-to-top";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.innerHTML = "↑";
    document.body.appendChild(backToTop);

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", function () {
        backToTop.classList.toggle("visible", window.scrollY > 500);
        if (document.querySelector("header")) {
            document.querySelector("header").classList.toggle("scrolled", window.scrollY > 20);
        }
    }, { passive: true });
}

function setupHeroParallax() {
    var hero = document.querySelector(".standalone-page, .division-hero, .about-hero, .contact-hero, .cart-hero");
    if (!hero) return;

    window.addEventListener("mousemove", function (event) {
        if (window.innerWidth < 800) return;
        var x = (event.clientX / window.innerWidth - 0.5) * 8;
        var y = (event.clientY / window.innerHeight - 0.5) * 8;
        hero.style.backgroundPosition = "calc(50% + " + x + "px) calc(50% + " + y + "px)";
    }, { passive: true });
}

function setupGalleryAutoplay() {
    var gallery = document.querySelector(".gallery-grid");
    if (!gallery) return;

    var images = gallery.querySelectorAll("img");
    if (images.length < 2) return;

    var index = 0;
    window.setInterval(function () {
        if (document.hidden) return;
        index = (index + 1) % images.length;
        images.forEach(function (image, imageIndex) {
            image.classList.toggle("slider-highlight", imageIndex === index);
        });
    }, 3500);
}

document.addEventListener("DOMContentLoaded", function () {
    initializeWebsite();
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidMobile(mobile) {
    return /^[0-9+() -]{8,18}$/.test(mobile);
}

function animateAboutStats() {
    var statElements = document.querySelectorAll(".about-stats strong");
    if (!statElements.length) return;

    statElements.forEach(function (element) {
        var original = element.textContent;
        var number = parseInt(original.replace(/[^0-9]/g, ""), 10);
        if (!number) return;

        var suffix = original.replace(/[0-9]/g, "");
        var current = 0;
        var timer = setInterval(function () {
            current += Math.ceil(number / 20);
            if (current >= number) {
                current = number;
                clearInterval(timer);
            }
            element.textContent = current + suffix;
        }, 35);
    });
}