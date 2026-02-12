"use client";

import Image from "next/image";
import Link from "next/link";
import { heroContent, socialLinks } from "@/constants";
import { useState, useEffect } from "react";

const heroImages = [
    "/images/hero.jpg",
    "/images/hero1.jpeg",
    "/images/hero2.jpeg",
    "/images/hero3.jpeg",
    "/images/hero4.jpeg",
    "/images/hero5.jpeg",
    "/images/hero6.jpeg",
];

export default function HeroBanner() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) =>
                prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000); // Change image every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="trv-banner-1-wrap">
            {/* Image Slider */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                {heroImages.map((src, index) => (
                    <Image
                        key={src}
                        src={src}
                        alt={`Sri Lanka Hero ${index + 1}`}
                        fill
                        priority={index === 0}
                        style={{
                            objectFit: 'cover',
                            opacity: index === currentImageIndex ? 1 : 0,
                            transition: 'opacity 1s ease-in-out'
                        }}
                    />
                ))}
            </div>

            <div className="trv-banner-1-overlay">
                <div className="trv-banner-1-text">
                    <span className="trv-banner-1-text-small">{heroContent.subtitle}</span>
                    <div className="trv-banner-1-text-mid">
                        <h1 className="trv-banner-1-text-large" title="Sri Lanka">
                            {heroContent.title}{" "}
                            <Image
                                className="trv-btrfly"
                                src="/images/butterfly.gif"
                                alt="butterfly"
                                width={100}
                                height={100}
                                unoptimized
                            />
                        </h1>
                        <h1 className="trv-banner-1-text-large-outline" title="Sri Lanka">
                            {heroContent.title}
                        </h1>
                    </div>

                    <div className="trv-banner-text-detail">
                        {heroContent.tagline}
                    </div>
                    <div className="trv-banner-btn">
                        <Link href="/tours" className="site-button butn-bg-shape">
                            {heroContent.ctaButton}
                        </Link>
                    </div>
                </div>

                <div className="trv-banner-1-social">
                    <span>Follow Us</span>
                    <ul>
                        <li>
                            <a href={socialLinks.facebook}>
                                <i className="feather feather-facebook"></i>
                            </a>
                        </li>
                        <li>
                            <a href={socialLinks.instagram}>
                                <i className="feather feather-instagram"></i>
                            </a>
                        </li>
                        <li>
                            <a href={socialLinks.whatsapp}>
                                <i className="bi bi-whatsapp"></i>
                            </a>
                        </li>
                        <li>
                            <a href={socialLinks.twitter}>
                                <i className="bi bi-twitter-x"></i>
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="twm-img-bg-circle-area">
                    <div className="twm-img-bg-circle1-wrap">
                        <div className="twm-img-bg-circle1 rotate-center">
                            <span></span>
                        </div>
                    </div>
                    <div className="twm-img-bg-circle2-wrap">
                        <div className="twm-img-bg-circle2 rotate-center-reverse">
                            <span></span>
                        </div>
                    </div>
                    <div className="twm-img-bg-circle3-wrap">
                        <div className="twm-img-bg-circle3 rotate-center">
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>


            <div className="trv-cloud-1">
                <div className="marquee-hm1-cloud1">
                    <Image src="/images/cloud-1.png" alt="Cloud" width={400} height={200} />
                </div>
            </div>
            <div className="trv-cloud-2">
                <div className="marquee-hm1-cloud2">
                    <Image src="/images/cloud-2.png" alt="Cloud" width={300} height={150} />
                </div>
            </div>
        </div>
    );
}
