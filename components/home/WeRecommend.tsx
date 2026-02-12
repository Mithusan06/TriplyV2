"use client";

import Image from "next/image";
import Link from "next/link";
import { siteInfo } from "@/constants";

export default function WeRecommend() {
    return (
        <div className="section-full p-t120 p-b0 trv-we-recommend">
            <div className="container">
                <div className="section-content">
                    <div className="trv-we-recommend-row">
                        <div className="row">
                            <div className="col-xl-5 col-lg-7 col-md-12">
                                <div className="trv-we-recommend-content">
                                    {/* Title */}
                                    <div className="section-head trv-head-title-wrap left-position">
                                        <h2 className="trv-head-title">
                                            Why <span className="site-text-yellow">Choose </span>
                                            Triply for Your Sri Lanka Adventure
                                        </h2>
                                        <div className="trv-head-discription">
                                            {siteInfo.description} We specialize in crafting authentic
                                            Sri Lankan experiences, from ancient cultural sites to pristine
                                            beaches and lush tea plantations.
                                        </div>
                                    </div>

                                    <div className="trv-we-rec-mid-section">
                                        <div className="trv-24-7-bx">
                                            <div className="trv-24-7-info">
                                                <span className="nbr">24/7</span>
                                                <span className="info">Local Support</span>
                                            </div>
                                        </div>

                                        <div className="trv-icon-bx-st1-bx">
                                            <div className="trv-icon-bx-st1 m-b30">
                                                <div className="trv-icon-bx-media">
                                                    <span>
                                                        <Image
                                                            src="/images/trv-icon/travel-guide.png"
                                                            alt="Local Experts"
                                                            width={50}
                                                            height={50}
                                                        />
                                                    </span>
                                                </div>
                                                <div className="trv-icon-bx-info">
                                                    <h4 className="trv-icon-bx-title">Local Expert Guides</h4>
                                                    <p className="p-text">
                                                        Our experienced local guides share authentic stories,
                                                        hidden gems, and insider knowledge of Sri Lanka.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="trv-icon-bx-st1 m-b30">
                                                <div className="trv-icon-bx-media">
                                                    <span>
                                                        <Image
                                                            src="/images/trv-icon/mission-icon.png"
                                                            alt="Sustainable Tourism"
                                                            width={50}
                                                            height={50}
                                                        />
                                                    </span>
                                                </div>
                                                <div className="trv-icon-bx-info">
                                                    <h4 className="trv-icon-bx-title">Sustainable Tourism</h4>
                                                    <p className="p-text">
                                                        We are committed to eco-friendly practices and supporting
                                                        local communities across Sri Lanka.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="trv-we-rec-bottom-section">
                                        <div className="trv-we-rec-btn">
                                            <Link
                                                href="/tours"
                                                className="site-button butn-bg-shape"
                                            >
                                                Explore Tours
                                            </Link>
                                        </div>
                                        <div className="trv-hpy-cus">
                                            <div className="trv-cus-pic-box">
                                                <span className="trv-cus-pic-box-pic first-bx">
                                                    <Image
                                                        src="/images/hpy-cus/pic1.jpg"
                                                        alt="Happy Traveler"
                                                        width={50}
                                                        height={50}
                                                    />
                                                </span>
                                                <span className="trv-cus-pic-box-pic">
                                                    <Image
                                                        src="/images/hpy-cus/pic2.jpg"
                                                        alt="Happy Traveler"
                                                        width={50}
                                                        height={50}
                                                    />
                                                </span>
                                                <span className="trv-cus-pic-box-pic">
                                                    <Image
                                                        src="/images/hpy-cus/pic3.jpg"
                                                        alt="Happy Traveler"
                                                        width={50}
                                                        height={50}
                                                    />
                                                </span>
                                            </div>
                                            <div className="trv-hpy-cus-count">
                                                <span>15K+</span>
                                                <p>Happy Travelers</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-7 col-lg-5 col-md-12 trv-we-rec-media-main-wrap">
                                <div className="trv-year-section">
                                    <div className="trv-year-media">
                                        <Image
                                            src="/images/plane1.png"
                                            alt="Plane"
                                            width={100}
                                            height={80}
                                        />
                                    </div>
                                    <div className="trv-year-info">
                                        <h2 className="numbr">12</h2>
                                        <span>Years in Sri Lanka</span>
                                    </div>
                                </div>
                                <div className="trc-we-rec-circle-bx">
                                    <Image
                                        src="/images/we-rec-pic2.jpg"
                                        alt="Sri Lanka Travel"
                                        width={200}
                                        height={200}
                                    />
                                </div>
                                <div className="trv-we-rec-media-main">
                                    <Image
                                        src="/images/we-rec-pic.png"
                                        alt="Explore Sri Lanka with Triply"
                                        width={600}
                                        height={500}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
