"use client";

import Image from "next/image";
import Link from "next/link";

export default function ClientLogos() {
    return (
        <div className="section-full trv-client-section">
            <div className="trv-client-row">
                <div className="container">
                    <div className="section-content">
                        <div className="trv-client-carousel">
                            <div className="row">
                                <div className="col-xl-3 col-lg-12 col-md-12">
                                    <div className="trv-client-titlesection">
                                        <h2 className="trv-head-title">
                                            <span className="site-text-yellow">Trusted </span>Partners
                                        </h2>
                                    </div>
                                </div>
                                <div className="col-xl-9 col-lg-12 col-md-12">
                                    <div className="owl-carousel home-client-carousel">
                                        {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((num, index) => (
                                            <div className="item" key={index}>
                                                <div className="ow-client-logo">
                                                    <div className="client-logo client-logo-media">
                                                        <Link href="/partners">
                                                            <Image
                                                                src={`/images/client-logo/dark/${num}.png`}
                                                                alt={`Partner ${num}`}
                                                                width={150}
                                                                height={60}
                                                            />
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
