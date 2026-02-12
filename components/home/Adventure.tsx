"use client";

import Image from "next/image";
import Link from "next/link";

export default function Adventure() {
    return (
        <div
            className="trv-adventure-st1"
            style={{ backgroundImage: "url(/images/background/adv-bg.jpg)" }}
        >
            <div className="circle-text2">
                <div className="emblem-wrap">
                    <div className="emblem">Explore-Sri-Lanka-With-Triply-</div>
                    <i>
                        <Image
                            src="/images/advanture-st1.png"
                            alt="Sri Lanka"
                            width={60}
                            height={60}
                        />
                    </i>
                </div>
            </div>
            <h2 className="adventure-title">Sri Lanka</h2>
            <p className="adventure-text">Your Adventure Awaits</p>
            <Link href="/contact" className="site-button butn-bg-shape">
                Plan Your Trip
            </Link>
        </div>
    );
}
