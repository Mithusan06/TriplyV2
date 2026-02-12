"use client";

import Image from "next/image";
import { stats } from "@/constants";

export default function VideoAchievement() {
    return (
        <div className="section-full trv-achivment-section">
            <div className="container">
                <div className="trv-achivment-row">
                    <div className="parallax-section">
                        <div className="parallax-content">
                            <div className="video-section-outer">
                                <div className="video-section">
                                    <a
                                        href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                                        className="mfp-video play-now-video"
                                    >
                                        <i className="icon fa fa-play"></i>
                                        <span className="ripple"></span>
                                    </a>
                                </div>
                            </div>
                            <div className="trv-say-yesbx-wrap">
                                <div className="trv-say-yesbx">
                                    <div className="say-title">
                                        Say <span>Yes!</span>
                                    </div>
                                    <div className="say-title2">To Sri Lanka</div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="trv-vid-st2 parallax-image"
                            style={{ backgroundImage: "url(/images/background/vid-bg2.jpg)" }}
                        ></div>
                        <div className="trv-vid-st2-counter">
                            <div className="row">
                                {stats.map((stat, index) => (
                                    <div
                                        className="col-lg-3 col-md-6 col-sm-6 col-6 m-b30"
                                        key={index}
                                    >
                                        <div className="trv-counter-outer-one">
                                            <div className="trv-counter-media">
                                                <Image
                                                    src={`/images/trv-icon/${stat.icon}`}
                                                    alt={stat.title}
                                                    width={60}
                                                    height={60}
                                                />
                                            </div>
                                            <div className="trv-icon-content-info">
                                                <h4 className="trv-icon-title">{stat.title}</h4>
                                                <div className="counter-out">
                                                    <span className="counter">{stat.count}</span>
                                                    <b>{stat.suffix}</b>
                                                </div>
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
    );
}
