"use client";

import Image from "next/image";
import Link from "next/link";
import { tours } from "@/constants";

export default function PopularTours() {
    return (
        <div className="section-full trv-popular-tours p-t120">
            <div className="container-fluid">
                {/* Title */}
                <div className="section-head trv-head-title-wrap center-position">
                    <h2 className="trv-head-title">
                        Popular <span className="site-text-yellow">Sri Lanka Tours</span>
                    </h2>
                    <div className="trv-head-discription">
                        Handcrafted tour packages to explore the best of Sri Lanka
                    </div>
                    <div className="trv-head-title-image">
                        <Image
                            src="/images/background/Title-Separator.png"
                            alt="Separator"
                            width={100}
                            height={20}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className="section-content">
                    <div className="swiper trv-popular-tours-row trv-tours-st1-carousal swiper-nav-center-bottom">
                        <div className="swiper-wrapper">
                            {tours.map((tour, index) => (
                                <div className="swiper-slide" key={index}>
                                    <div className="trv-popular-tour-st1">
                                        <div className="trv-media">
                                            <Link href="/tours/detail">
                                                <Image
                                                    src={`/images/tour/style1/pic${(index % 6) + 1}.jpg`}
                                                    alt={tour.title}
                                                    width={350}
                                                    height={250}
                                                />
                                            </Link>
                                            <div className="trv-tour-duration">
                                                <i className="bi bi-calendar2-week"></i>
                                                <span>{tour.duration}</span>
                                            </div>
                                            <div className="trv-tour-title">
                                                <h3 className="trv-title">
                                                    <Link href="/tours/detail">
                                                        <i className="bi bi-geo-alt"></i>
                                                        {tour.location}
                                                    </Link>
                                                </h3>
                                            </div>
                                        </div>
                                        <div className="trv-content">
                                            <div className="trv-content-head-section">
                                                <div className="trv-tour-price">
                                                    <span className="price">{tour.price}</span>
                                                    <span className="price-duration">Per Person</span>
                                                </div>
                                                <div className="trv-tour-info">
                                                    <Link href="/tours/detail">{tour.description}</Link>
                                                </div>
                                            </div>
                                            <div className="trv-content-bottom-section">
                                                <div className="trv-book">
                                                    <Link href="/tours/detail" className="site-button outline">
                                                        Book Now
                                                    </Link>
                                                </div>
                                                <div className="trv-tour-rating">
                                                    <span className="trv-tour-review-count">
                                                        ({tour.rating} Rating)
                                                    </span>
                                                    <div className="trv-review-rating">
                                                        <i className="bi bi-star-fill"></i>
                                                        <i className="bi bi-star-fill"></i>
                                                        <i className="bi bi-star-fill"></i>
                                                        <i className="bi bi-star-fill"></i>
                                                        <i className="bi bi-star-fill"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="swiper-button-next"></div>
                        <div className="swiper-button-prev"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
