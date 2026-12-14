document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* ========== القائمة في الموبايل ========== */
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function setMenu(open) {
        navLinks.classList.toggle("active", open);
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
        menuToggle.textContent = open ? "✕" : "☰";
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            setMenu(!navLinks.classList.contains("active"));
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setMenu(false);
            });
        });

        // قفل القائمة بزرار Escape
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && navLinks.classList.contains("active")) {
                setMenu(false);
                menuToggle.focus();
            }
        });
    }

    /* ========== البحث عن الأطباء ========== */
    const searchInput = document.getElementById("searchInput");
    const specialtySelect = document.getElementById("specialtySelect");
    const searchBtn = document.getElementById("searchBtn");
    const noResults = document.getElementById("noResults");

    // توحيد النص العربي: يشيل التشكيل والتطويل ويوحد الألف والياء والتاء المربوطة
    function normalize(text) {
        return String(text || "")
            .toLowerCase()
            .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
            .replace(/[إأآٱ]/g, "ا")
            .replace(/ى/g, "ي")
            .replace(/ة/g, "ه")
            .replace(/ؤ/g, "و")
            .replace(/ئ/g, "ي")
            .replace(/\s+/g, " ")
            .trim();
    }

    // نص الكارت للبحث: الاسم + كل الفقرات (التخصص، العنوان...) بدون نص الأزرار
    function getCardSearchText(card) {
        const parts = [];
        const title = card.querySelector("h3");
        if (title) parts.push(title.textContent);
        card.querySelectorAll("p").forEach(function (p) {
            parts.push(p.textContent);
        });
        return normalize(parts.join(" "));
    }

    function searchDoctors(shouldScroll) {
        if (!searchInput || !specialtySelect) return;

        const searchText = normalize(searchInput.value);
        const specialty = specialtySelect.value;
        const doctorCards = document.querySelectorAll(".doctor-card");
        let found = 0;

        doctorCards.forEach(function (card) {
            const matchesText = !searchText || getCardSearchText(card).includes(searchText);
            const matchesSpecialty = !specialty || card.dataset.specialty === specialty;
            const visible = matchesText && matchesSpecialty;

            card.style.display = visible ? "" : "none";
            if (visible) found++;
        });

        if (noResults) {
            noResults.hidden = found !== 0;
        }

        if (shouldScroll) {
            const doctorsSection = document.getElementById("doctors");
            if (doctorsSection) {
                const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                doctorsSection.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth"
                });
            }
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", function (event) {
            event.preventDefault();
            searchDoctors(true);
        });
    }

    if (searchInput) {
        searchInput.addEventListener("keydown", function (event) {
            // isComposing: عشان Enter أثناء الكتابة بلوحات مفاتيح IME ما يشغلش البحث
            if (event.key === "Enter" && !event.isComposing) {
                event.preventDefault();
                searchDoctors(true);
            }
        });
    }

    if (specialtySelect) {
        specialtySelect.addEventListener("change", function () {
            searchDoctors(false);
        });
    }

    /* ========== كروت التخصصات ========== */
    document.querySelectorAll(".specialty-card").forEach(function (card) {
        function chooseSpecialty() {
            if (!specialtySelect || !searchInput) return;
            specialtySelect.value = card.dataset.specialty || "";
            searchInput.value = "";
            searchDoctors(true);
        }

        card.addEventListener("click", chooseSpecialty);

        // لو الكارت مش زرار أو رابط، نخليه يشتغل بالكيبورد كمان
        const isNativeControl = card.matches("a, button");
        if (!isNativeControl) {
            if (!card.hasAttribute("tabindex")) card.setAttribute("tabindex", "0");
            if (!card.hasAttribute("role")) card.setAttribute("role", "button");
            card.addEventListener("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    chooseSpecialty();
                }
            });
        }
    });
});
