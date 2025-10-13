$(document).ready(function () {
    $(".sliders" ).owlCarousel({
        loop: true,
        nav: true,
        dots: true,
        autoplay: true,
        autoplaySpeed: 1000,
        autoplayTimeout: 4000,
        animateOut: "fadeOut",
        items: 1,
        navText: ["&#10094;", "&#10095;" ], // Custom arrows
        responsive: {
            0: {
                items: 1,
                nav: false
            },
            600: {
                items: 1
            },
            1000: {
                items: 1
            }
        }
    });
});

$(document).ready(function () {
    $(".products").owlCarousel({
        margin: 20,
        loop: true,
        nav: true, // Enable nav arrows
        dots: false, // Show dots
        autoplay: true,
        autoplaySpeed: 1000,
        autoplayTimeout: 4000,
        animateOut: "fadeOut",
        items: 1,
        navText: [
            '<span class="custom-prev">&#10094;</span>', // Left arrow
            '<span class="custom-next">&#10095;</span>'  // Right arrow
        ],
        responsive: {
            0: {
                items: 1,
                nav: false // Hide nav on mobile if you want
            },
            600: {
                items: 2,
            },
            1000: {
                items: 3,
                margin: 10,
                stagePadding: 80
            },
            1300: {
                items: 4
            }
        }
    });
});



