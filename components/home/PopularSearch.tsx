"use client";

import Image from "next/image";
import Link from "next/link";

const popularSearches = [
    { name: "Sigiriya", count: "150+ Tours" },
    { name: "Kandy", count: "120+ Tours" },
    { name: "Ella", count: "95+ Tours" },
    { name: "Galle", count: "110+ Tours" },
    { name: "Yala Safari", count: "85+ Tours" },
    { name: "Mirissa", count: "70+ Tours" },
];

export default function PopularSearch() {
    return (
        <div className="section-full trv-popular-search">
            <div className="trv-pop-search-carousel-bx">
                <div className="owl-carousel tvr-pop-search-carousel">
                    {[...popularSearches, ...popularSearches].map((item, index) => (
                        <div className="item" key={index}>
                            <div className="tvr-pop-tour">
                                <div className="tvr-total-listing">
                                    <i className="bi bi-flag"></i>
                                    {item.count}
                                </div>
                                <Link href="/tours" className="tvr-pop-tour-name">
                                    {item.name}
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="container">
                <div className="tvr-pop-search-bot-section">
                    <div className="row">
                        <div className="col-md-5">
                            <div className="media">
                                <Image
                                    src="/images/pop-search-left-pic.png"
                                    alt="Popular Sri Lanka Destinations"
                                    width={300}
                                    height={250}
                                />
                            </div>
                        </div>
                        <div className="col-md-7">
                            <div className="tvr-large-title-st1">
                                <span className="sm-title">Popular!</span>
                                <h2 className="lg-title">Destinations</h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
