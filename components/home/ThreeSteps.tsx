"use client";

import Image from "next/image";
import Link from "next/link";
import { whyChooseUs, siteInfo } from "@/constants";

const steps = [
    {
        num: "01",
        title: "Choose Your Experience",
        description: "Browse our curated Sri Lanka tours or tell us your dream itinerary",
        icon: "destination.png",
    },
    {
        num: "02",
        title: "Confirm & Pay",
        description: "Easy online booking with secure payment options",
        icon: "make-payment.png",
    },
    {
        num: "03",
        title: "Start Your Adventure",
        description: "We handle everything - just pack your bags and explore Sri Lanka!",
        icon: "travelling.png",
    },
];

export default function ThreeSteps() {
    return (
        <div className="section-full trv-3step-section">
            <div className="trv-yl-shedow-left"></div>
            <div className="trv-yl-shedow-right"></div>
            <div className="trv-bl-shedow-top"></div>
            <div className="container">
                <div className="section-content">
                    <div className="trv-3step-section-row">
                        <div className="row">
                            <div className="col-xl-7 col-lg-12 col-md-12">
                                <div className="trv-3step-section-left">
                                    {/* Title */}
                                    <div className="section-head trv-head-title-wrap left-position">
                                        <h2 className="trv-head-title">
                                            <span className="site-text-yellow">3 Easy Steps </span>to Book
                                            Your Sri Lanka Trip
                                        </h2>
                                    </div>

                                    <div className="trv-3step-section-l-mid">
                                        <div className="trv-offer-st1">
                                            <div className="media">
                                                <Image
                                                    src="/images/offer/pic1.jpg"
                                                    alt="Special Offer"
                                                    width={100}
                                                    height={100}
                                                />
                                            </div>
                                            <div className="info">
                                                <span className="sm-title">Early Bird Offer</span>
                                                <div className="ofr-price">
                                                    <h2 className="lg-title">20</h2>
                                                    <div className="per-off">
                                                        %<span>Off</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="trv-step-bx2-wrap">
                                            {steps.map((step, index) => (
                                                <div className="trv-step-bx2" key={index}>
                                                    <div className="trv-tp-part">
                                                        <div className="trv-num">{step.num}</div>
                                                        <div className="info">
                                                            <div className="trv-title">{step.title}</div>
                                                            <p className="trv-text">{step.description}</p>
                                                        </div>
                                                        <div className="trv-icon-back">
                                                            <div className="trv-icon-front">
                                                                <Image
                                                                    src={`/images/trv-icon/${step.icon}`}
                                                                    alt={step.title}
                                                                    width={50}
                                                                    height={50}
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-5 col-lg-12 col-md-12">
                                <div className="trv-for-summer-section">
                                    <Image
                                        src="/images/Girl-Image.png"
                                        alt="Travel Sri Lanka"
                                        className="media-girl"
                                        width={400}
                                        height={500}
                                    />
                                    <Image
                                        src="/images/hotballon-Left.png"
                                        alt="Balloon"
                                        className="media-left-ballon"
                                        width={100}
                                        height={130}
                                    />
                                    <Image
                                        src="/images/hotballon-right.png"
                                        alt="Balloon"
                                        className="media-right-ballon"
                                        width={80}
                                        height={100}
                                    />
                                    <Image
                                        src="/images/cloud-1.png"
                                        alt="Cloud"
                                        className="media-cloud1"
                                        width={150}
                                        height={80}
                                    />
                                    <Image
                                        src="/images/cloud-2.png"
                                        alt="Cloud"
                                        className="media-cloud2"
                                        width={120}
                                        height={60}
                                    />
                                    <div className="trv-for-summer-text-wrap">
                                        <span>
                                            Visit <b>Sri Lanka!</b>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Choose Us */}
                <div className="trv-whychoose">
                    <div className="w-choo-left">
                        <h3 className="w-title">Why Choose Triply!</h3>
                        <div className="trv-cloumn-list">
                            <ul>
                                {whyChooseUs.slice(0, 4).map((item, index) => (
                                    <li key={index}>
                                        <i className="feather feather-check"></i>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link href="/about" className="site-button butn-bg-shape">
                            Learn More
                        </Link>
                    </div>
                    <div className="w-choo-right">
                        <div className="media">
                            <Image
                                src="/images/24-Image.png"
                                alt="24/7 Support"
                                width={80}
                                height={80}
                            />
                        </div>
                        <div className="info">
                            <h3 className="call-us">Call Us</h3>
                            <span className="num">{siteInfo.phone}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
