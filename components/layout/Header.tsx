"use client";

import Link from "next/link";
import Image from "next/image";
import { siteInfo } from "@/constants";
import { useState, useEffect } from "react";

export default function Header() {
    const [isFixed, setIsFixed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsFixed(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };

    return (
        <>
            <header className={`sticky-header site-header header-style-1 mobile-sider-drawer-menu ${isFixed ? 'is-fixed' : ''} ${isMobileMenuOpen ? 'active' : ''}`}>
                <div className="main-bar-wraper navbar-expand-lg">
                    <div className="main-bar">
                        {/* NAV Toggle Button */}
                        <button
                            id="mobile-side-drawer"
                            type="button"
                            className={`navbar-toggler ${isMobileMenuOpen ? '' : 'collapsed'}`}
                            onClick={toggleMobileMenu}
                        >
                            <span className="sr-only">Toggle navigation</span>
                            <span className="icon-bar icon-bar-first"></span>
                            <span className="icon-bar icon-bar-two"></span>
                            <span className="icon-bar icon-bar-three"></span>
                        </button>

                        <div className="logo-header">
                            <div className="logo-header-inner logo-header-one">
                                <Link href="/">
                                    <Image
                                        src="/images/triply-logo.png"
                                        alt="Triply - Explore Sri Lanka"
                                        width={160}
                                        height={160}
                                        style={{ width: '160px', height: 'auto' }}
                                        priority
                                    />
                                </Link>
                            </div>
                        </div>

                        {/* MAIN Nav */}
                        <div className={`nav-animation header-nav navbar-collapse ${isMobileMenuOpen ? 'collapse show' : 'collapse'} d-flex justify-content-end`}>
                            <ul className="nav navbar-nav">
                                <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link></li>
                                <li><Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link></li>
                                <li className="has-child">
                                    <a href="#destinations">Destinations</a>
                                    <ul className="sub-menu">
                                        <li><Link href="/destinations/sigiriya">Sigiriya</Link></li>
                                        <li><Link href="/destinations/kandy">Kandy</Link></li>
                                        <li><Link href="/destinations/galle">Galle</Link></li>
                                        <li><Link href="/destinations/ella">Ella</Link></li>
                                        <li><Link href="/destinations/mirissa">Mirissa</Link></li>
                                        <li><Link href="/destinations/yala">Yala National Park</Link></li>
                                        <li><Link href="/destinations/nuwara-eliya">Nuwara Eliya</Link></li>
                                        <li><Link href="/destinations/trincomalee">Trincomalee</Link></li>
                                    </ul>
                                </li>
                                <li className="has-child">
                                    <a href="#tours">Tours</a>
                                    <ul className="sub-menu">
                                        <li><Link href="/tours/cultural">Cultural Tours</Link></li>
                                        <li><Link href="/tours/wildlife">Wildlife Safari</Link></li>
                                        <li><Link href="/tours/beach">Beach Holidays</Link></li>
                                        <li><Link href="/tours/adventure">Adventure Tours</Link></li>
                                        <li><Link href="/tours/honeymoon">Honeymoon Packages</Link></li>
                                        <li><Link href="/tours/all">View All Tours</Link></li>
                                    </ul>
                                </li>
                                <li><Link href="/locations" onClick={() => setIsMobileMenuOpen(false)}>Locations</Link></li>
                                <li><Link href="/itinerary" onClick={() => setIsMobileMenuOpen(false)}>Itinerary</Link></li>
                                <li><Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link></li>
                                <li><Link href="/blog" onClick={() => setIsMobileMenuOpen(false)}>Blog</Link></li>
                                <li><Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link></li>
                            </ul>
                        </div>

                        {/* Header Right Section */}
                        <div className="extra-nav header-1-nav">
                            <div className="extra-cell two trv-r-section-block">
                                <a href="#" className="navSidebar-button" onClick={(e) => { e.preventDefault(); toggleSidebar(); }}>
                                    <span className="trv-nev-line1"></span>
                                    <span className="trv-nev-line2"></span>
                                    <span className="trv-nev-line1"></span>
                                    <b className="trv-new-info-btn">Info</b>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Sidebar popup Item */}
            <div className={`xs-sidebar-group info-group ${isSidebarOpen ? 'active' : ''}`}>
                <div className="xs-overlay xs-bg-black" onClick={toggleSidebar}></div>
                <div className="xs-sidebar-widget">
                    <div className="sidebar-widget-container">
                        <div className="widget-heading">
                            <a href="#" className="close-side-widget" onClick={(e) => { e.preventDefault(); toggleSidebar(); }}>
                                ✕
                            </a>
                        </div>
                        <div className="sidebar-textwidget">
                            <div className="sidebar-info-contents">
                                <div className="content-inner">
                                    <div className="content-box">
                                        <div className="trv-side-pnl-info">
                                            <div className="trv-side-pnl-logo">
                                                <Image
                                                    src="/images/triply-logo.png"
                                                    alt="Triply"
                                                    width={150}
                                                    height={50}
                                                />
                                            </div>
                                            <div className="trv-side-pnl-content">
                                                <div className="trv-side-pnl-content-mid">
                                                    <h3 className="trv-sm-title">Explore Sri Lanka</h3>
                                                    <h3 className="trv-lg-title">Your Dream Vacation Awaits</h3>
                                                    <p>{siteInfo.description}</p>
                                                </div>
                                                <h3 className="trv-sm-title">Popular Tour Packages</h3>
                                                <ul className="trv-side-pnl-plan">
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$299</h2>
                                                        <span>Cultural Tour</span>
                                                    </li>
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$449</h2>
                                                        <span>Beach Package</span>
                                                    </li>
                                                    <li>
                                                        <h2 className="trv-side-pnl-plan-count">$1,299</h2>
                                                        <span>Full Island</span>
                                                    </li>
                                                </ul>
                                                <ul className="social-icons">
                                                    <li>
                                                        <a href="https://www.facebook.com/triply.lk">FB</a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.instagram.com/triply.lk">IG</a>
                                                    </li>
                                                    <li>
                                                        <a href="https://www.twitter.com/triply_lk">TW</a>
                                                    </li>
                                                    <li>
                                                        <a href="https://wa.me/94112345678">WA</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}></div>
            )}
        </>
    );
}
