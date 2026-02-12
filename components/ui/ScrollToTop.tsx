"use client";

import Image from "next/image";

export default function ScrollToTop() {
    return (
        <button className="scroltop vert-move">
            <span className="relative" id="btn-vibrate">
                <Image
                    src="/images/scroll-top.png"
                    alt="Scroll to top"
                    width={50}
                    height={50}
                />
            </span>
        </button>
    );
}
