document.addEventListener("DOMContentLoaded", function () {
    var navbar = document.querySelector(".navbar.fixed-top");
    var collapseElement = document.getElementById("main-navbar");
    var floatingGroups = document.querySelectorAll(".floating-label-form-group");
    var sectionNavLinks = Array.from(document.querySelectorAll('#main-navbar .nav-link[href^="#"]')).filter(function (link) {
        var targetId = link.getAttribute("href");
        return targetId && targetId !== "#page-top" && document.querySelector(targetId);
    });

    function updateNavbarShrink() {
        if (!navbar) return;
        if (window.scrollY >= 300) {
            navbar.classList.add("navbar-shrink");
        } else {
            navbar.classList.remove("navbar-shrink");
        }
    }

    function updateFloatingLabelState(group) {
        var control = group.querySelector("input, textarea");
        if (!control) return;
        if ((control.value || "").trim().length > 0) {
            group.classList.add("floating-label-form-group-with-value");
        } else {
            group.classList.remove("floating-label-form-group-with-value");
        }
    }

    function hideMobileNavbar() {
        var toggler = document.querySelector(".navbar-toggler");
        if (!collapseElement || !toggler || !window.bootstrap || !window.bootstrap.Collapse) return;
        if (window.getComputedStyle(toggler).display === "none") return;

        var collapse = window.bootstrap.Collapse.getOrCreateInstance(collapseElement, { toggle: false });
        collapse.hide();
        window.setTimeout(function () {
            collapse.hide();
        }, 360);
    }

    function updateActiveNavLink() {
        var markerOffset = Math.min(window.innerHeight * 0.34, 360);
        var marker = window.scrollY + (navbar ? navbar.offsetHeight : 0) + markerOffset;
        var currentLink = null;

        sectionNavLinks.forEach(function (link) {
            var section = document.querySelector(link.getAttribute("href"));
            if (!section) return;

            var top = section.offsetTop;
            var bottom = top + section.offsetHeight;
            if (marker >= top && marker < bottom) {
                currentLink = link;
            }
        });

        sectionNavLinks.forEach(function (link) {
            link.classList.toggle("active", link === currentLink);
        });
    }

    document.querySelectorAll('.page-scroll a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            var targetId = link.getAttribute("href");
            var target = targetId ? document.querySelector(targetId) : null;
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            hideMobileNavbar();
        });
    });

    if (collapseElement && window.bootstrap && window.bootstrap.Collapse) {
        document.querySelectorAll("#main-navbar .nav-link").forEach(function (link) {
            link.addEventListener("click", function () {
                hideMobileNavbar();
            });
        });
    }

    floatingGroups.forEach(function (group) {
        var control = group.querySelector("input, textarea");
        if (!control) return;
        updateFloatingLabelState(group);
        control.addEventListener("input", function () {
            updateFloatingLabelState(group);
        });
        control.addEventListener("focus", function () {
            group.classList.add("floating-label-form-group-with-focus");
        });
        control.addEventListener("blur", function () {
            group.classList.remove("floating-label-form-group-with-focus");
            updateFloatingLabelState(group);
        });
    });

    updateNavbarShrink();
    updateActiveNavLink();
    window.addEventListener("scroll", function () {
        updateNavbarShrink();
        updateActiveNavLink();
    }, { passive: true });
    window.addEventListener("resize", updateActiveNavLink);
});
