"use client";

import { useEffect } from "react";

// Import CSS from npm packages (client-side)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "swiper/css/bundle";
import "owl.carousel/dist/assets/owl.carousel.min.css";
import "magnific-popup/dist/magnific-popup.css";

export default function VendorLoader() {
    useEffect(() => {
        const loadVendorJS = async () => {
            try {
                // jQuery must be loaded first for plugins that depend on it
                const jQueryModule = await import("jquery");
                const jQuery = jQueryModule.default || jQueryModule;
                (window as unknown as Record<string, unknown>).jQuery = jQuery;
                (window as unknown as Record<string, unknown>).$ = jQuery;

                // Bootstrap JS (includes Popper)
                await import("bootstrap");

                // GSAP animation library
                await import("gsap");

                // Swiper carousel
                await import("swiper/bundle");

                // Isotope layout
                await import("isotope-layout");

                // ImagesLoaded
                await import("imagesloaded");

                // Owl Carousel (requires jQuery on window)
                try {
                    await import("owl.carousel");
                } catch {
                    /* optional - may not work in SSR */
                }

                // Magnific Popup (requires jQuery on window)
                try {
                    await import("magnific-popup");
                } catch {
                    /* optional - may not work in SSR */
                }
            } catch (err) {
                console.warn("VendorLoader: some libraries failed to load", err);
            }
        };

        loadVendorJS();
    }, []);

    return null;
}
