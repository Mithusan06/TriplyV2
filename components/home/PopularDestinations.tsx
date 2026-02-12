"use client";

import Image from "next/image";
import Link from "next/link";

const destinations = [
    { name: "Sigiriya", image: "pic1.jpg", description: "Ancient rock fortress" },
    { name: "Kandy", image: "pic2.jpg", description: "Cultural capital" },
    { name: "Galle", image: "pic3.jpg", description: "Historic fort city" },
    { name: "Ella", image: "pic4.jpg", description: "Hill country paradise" },
    { name: "Mirissa", image: "pic5.jpg", description: "Beach paradise" },
    { name: "Yala", image: "pic6.jpg", description: "Wildlife sanctuary" },
    { name: "Nuwara Eliya", image: "pic7.jpg", description: "Little England" },
    { name: "Trincomalee", image: "pic8.jpg", description: "Eastern beaches" },
];

export default function PopularDestinations() {
    return (
        <div
            className="section-full p-t120 p-b90 trv-popular-destination tvr-hot-ballon-wrap"
            style={{ backgroundImage: "url(/images/background/Cloud-bg.png)" }}
        >
            <div className="container">
                {/* Title */}
                <div className="section-head trv-head-title-wrap center-position">
                    <h2 className="trv-head-title">
                        Explore <span className="site-text-yellow">Sri Lanka</span>
                    </h2>
                    <div className="trv-head-discription">
                        Discover the Pearl of the Indian Ocean - from ancient temples to pristine beaches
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
                    <div className="swiper trv-popular-destination-row trv-pop-des-st1-carousal swiper-nav-center-bottom">
                        <div className="swiper-wrapper">
                            {destinations.map((dest, index) => (
                                <div className="swiper-slide" key={index}>
                                    <div className="trv-destination-bx1">
                                        <div className="trv-media">
                                            <Link href={`/destinations/${dest.name.toLowerCase().replace(' ', '-')}`}>
                                                <Image
                                                    src={`/images/destinations/style1/${dest.image}`}
                                                    alt={dest.name}
                                                    width={300}
                                                    height={400}
                                                />
                                            </Link>
                                        </div>
                                        <div className="trv-content">
                                            <h3 className="trv-title">
                                                <Link href={`/destinations/${dest.name.toLowerCase().replace(' ', '-')}`}>
                                                    {dest.name}
                                                </Link>
                                            </h3>
                                            <p className="trv-description">{dest.description}</p>
                                        </div>
                                        <div className="trv-on-hover">
                                            <Image
                                                src="/images/destinations/hotballon-right.png"
                                                alt="Hot Air Balloon"
                                                width={80}
                                                height={100}
                                            />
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

            <div className="left-hot-ballon">
                <Image
                    src="/images/hotballon-Left.png"
                    alt="Hot Air Balloon"
                    width={150}
                    height={200}
                />
            </div>
            <div className="right-hot-ballon">
                <Image
                    src="/images/hotballon-right.png"
                    alt="Hot Air Balloon"
                    width={100}
                    height={130}
                />
            </div>
        </div>
    );
}
