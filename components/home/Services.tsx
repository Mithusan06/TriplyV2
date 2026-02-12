"use client";

import Image from "next/image";
import { services } from "@/constants";

export default function Services() {
    return (
        <div className="section-full trv-we-off-service p-t120 p-b90">
            <div className="container">
                <div className="trv-we-off-sevice-row">
                    <div className="row">
                        <div className="col-lg-5 col-md-12">
                            <div className="trv-we-off-media">
                                <Image
                                    className="media1"
                                    src="/images/Left-Man-Image.png"
                                    alt="Sri Lanka Travel"
                                    width={400}
                                    height={500}
                                />
                                <Image
                                    className="media2"
                                    src="/images/travel-sites.png"
                                    alt="Sri Lanka Destinations"
                                    width={200}
                                    height={150}
                                />
                                <div className="img-bg-shade"></div>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-12">
                            <div className="trv-we-off-content">
                                {/* Title */}
                                <div className="section-head trv-head-title-wrap left-position with-bg-dark">
                                    <h2 className="trv-head-title">
                                        Our <span className="site-text-yellow">Services</span>
                                    </h2>
                                    <div className="trv-head-discription">
                                        At Triply, we offer comprehensive travel services tailored to make
                                        your Sri Lanka adventure unforgettable. From personalized itineraries
                                        to airport transfers, we&apos;ve got you covered.
                                    </div>
                                </div>

                                {/* Service boxes */}
                                <div className="row">
                                    {services.map((service, index) => (
                                        <div className="col-xl-4 col-lg-6 col-md-6 m-b30" key={index}>
                                            <div className={`trv-servi-bx1 trv-servi-bx-clr${index + 1}`}>
                                                <div className="trv-icon">
                                                    <span>
                                                        <Image
                                                            src={`/images/trv-icon/${service.icon}`}
                                                            alt={service.title}
                                                            width={50}
                                                            height={50}
                                                        />
                                                    </span>
                                                </div>
                                                <div className="trv-icon-content">
                                                    <h4 className="title">{service.title}</h4>
                                                    <p className="p-text">{service.description}</p>
                                                </div>
                                                <div className="trv-step-corner-bx">
                                                    <div className="trv-step-corner">
                                                        <span>Step</span>
                                                        <div className="number">{service.step}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="media1-large">
                                    <Image
                                        src="/images/landscape-pic.jpg"
                                        alt="Sri Lanka Landscape"
                                        width={600}
                                        height={300}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="trv-left-bulding">
                <Image
                    src="/images/building-1.png"
                    alt="Building"
                    width={200}
                    height={300}
                />
            </div>
            <div className="trv-right-sm-plane">
                <Image
                    src="/images/Right-top-plane.png"
                    alt="Plane"
                    width={100}
                    height={60}
                />
            </div>
        </div>
    );
}
