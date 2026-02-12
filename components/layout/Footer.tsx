"use client";

import Link from "next/link";
import Image from "next/image";
import { siteInfo, footerLinks } from "@/constants";
import colors from "@/constants/colors";

export default function Footer() {
    return (
        <footer style={{
            background: colors.background.dark,
            color: colors.text.light,
            paddingTop: '0'
        }}>
            {/* Newsletter Section */}
            <div style={{
                background: colors.primary,
                padding: '40px 0',
                marginBottom: '60px'
            }}>
                <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '30px'
                    }}>
                        <div>
                            <div style={{
                                fontSize: '36px',
                                fontWeight: '700',
                                color: colors.black,
                                marginBottom: '5px'
                            }}>
                                <span style={{ fontFamily: '"Kaushan Script", cursive' }}>Subscribe</span> Now!
                            </div>
                            <div style={{ color: colors.black, opacity: 0.8 }}>
                                Get the latest travel tips and exclusive Sri Lanka tour offers.
                            </div>
                        </div>
                        <form style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            <input
                                name="news-letter"
                                placeholder="Email address..."
                                type="email"
                                style={{
                                    padding: '15px 25px',
                                    borderRadius: '30px',
                                    border: 'none',
                                    outline: 'none',
                                    minWidth: '280px',
                                    fontSize: '16px',
                                    background: colors.white,
                                    color: colors.text.primary
                                }}
                            />
                            <button
                                type="submit"
                                style={{
                                    padding: '15px 30px',
                                    borderRadius: '30px',
                                    border: 'none',
                                    background: colors.black,
                                    color: colors.primary,
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    fontSize: '16px'
                                }}
                            >
                                Subscribe →
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Footer Main Content */}
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '40px',
                    paddingBottom: '50px',
                    borderBottom: `1px solid rgba(255,255,255,0.1)`
                }}>
                    {/* About Widget */}
                    <div style={{ maxWidth: '300px' }}>
                        <Link href="/" style={{ display: 'inline-block', marginBottom: '20px' }}>
                            <Image
                                src="/images/Triply Logo.png"
                                alt="Triply"
                                width={150}
                                height={50}
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                        </Link>
                        <p style={{ color: colors.text.lightMuted, lineHeight: '1.8', marginBottom: '25px' }}>
                            {siteInfo.description}
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            {[
                                { icon: 'bi-facebook', url: 'https://www.facebook.com/triply.lk' },
                                { icon: 'bi-instagram', url: 'https://www.instagram.com/triply.lk' },
                                { icon: 'bi-twitter-x', url: 'https://www.twitter.com/triply_lk' },
                                { icon: 'bi-whatsapp', url: 'https://wa.me/94112345678' }
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: colors.white,
                                        transition: 'all 0.3s ease',
                                        textDecoration: 'none'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = colors.primary;
                                        e.currentTarget.style.color = colors.black;
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                                        e.currentTarget.style.color = colors.white;
                                    }}
                                >
                                    <i className={`bi ${social.icon}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore Links */}
                    <div>
                        <h3 style={{
                            color: colors.primary,
                            fontSize: '20px',
                            fontWeight: '600',
                            marginBottom: '25px',
                            paddingBottom: '15px',
                            borderBottom: `2px solid ${colors.primary}`,
                            display: 'inline-block'
                        }}>
                            Explore
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.explore.map((link, index) => (
                                <li key={index} style={{ marginBottom: '12px' }}>
                                    <Link
                                        href={link.href}
                                        style={{
                                            color: colors.text.lightMuted,
                                            textDecoration: 'none',
                                            transition: 'color 0.3s ease',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.primary}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.text.lightMuted}
                                    >
                                        <span style={{ color: colors.primary }}>›</span> {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Destinations Links */}
                    <div>
                        <h3 style={{
                            color: colors.primary,
                            fontSize: '20px',
                            fontWeight: '600',
                            marginBottom: '25px',
                            paddingBottom: '15px',
                            borderBottom: `2px solid ${colors.primary}`,
                            display: 'inline-block'
                        }}>
                            Destinations
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            {footerLinks.destinations.map((link, index) => (
                                <li key={index} style={{ marginBottom: '12px' }}>
                                    <Link
                                        href={link.href}
                                        style={{
                                            color: colors.text.lightMuted,
                                            textDecoration: 'none',
                                            transition: 'color 0.3s ease',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = colors.primary}
                                        onMouseLeave={(e) => e.currentTarget.style.color = colors.text.lightMuted}
                                    >
                                        <span style={{ color: colors.primary }}>›</span> {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 style={{
                            color: colors.primary,
                            fontSize: '20px',
                            fontWeight: '600',
                            marginBottom: '25px',
                            paddingBottom: '15px',
                            borderBottom: `2px solid ${colors.primary}`,
                            display: 'inline-block'
                        }}>
                            Contact Us
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                            <li style={{ marginBottom: '20px', display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: colors.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: colors.black,
                                    flexShrink: 0
                                }}>
                                    <i className="bi bi-telephone"></i>
                                </div>
                                <div>
                                    <div style={{ color: colors.text.lightMuted, fontSize: '14px', marginBottom: '3px' }}>Phone</div>
                                    <a href={`tel:${siteInfo.phone.replace(/\s/g, '')}`} style={{ color: colors.white, textDecoration: 'none' }}>
                                        {siteInfo.phone}
                                    </a>
                                </div>
                            </li>
                            <li style={{ marginBottom: '20px', display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: colors.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: colors.black,
                                    flexShrink: 0
                                }}>
                                    <i className="bi bi-envelope"></i>
                                </div>
                                <div>
                                    <div style={{ color: colors.text.lightMuted, fontSize: '14px', marginBottom: '3px' }}>Email</div>
                                    <a href={`mailto:${siteInfo.email}`} style={{ color: colors.white, textDecoration: 'none' }}>
                                        {siteInfo.email}
                                    </a>
                                </div>
                            </li>
                            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    background: colors.primary,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: colors.black,
                                    flexShrink: 0
                                }}>
                                    <i className="bi bi-geo-alt"></i>
                                </div>
                                <div>
                                    <div style={{ color: colors.text.lightMuted, fontSize: '14px', marginBottom: '3px' }}>Address</div>
                                    <span style={{ color: colors.white }}>{siteInfo.address}</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Instagram Gallery */}
                <div style={{ padding: '50px 0', borderBottom: `1px solid rgba(255,255,255,0.1)` }}>
                    <h3 style={{
                        color: colors.primary,
                        fontSize: '24px',
                        fontWeight: '600',
                        marginBottom: '25px',
                        textAlign: 'center'
                    }}>
                        📸 Follow Us on Instagram
                    </h3>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                        gap: '10px',
                        maxWidth: '900px',
                        margin: '0 auto'
                    }}>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                            <a
                                key={num}
                                href="https://www.instagram.com/triply.lk"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    position: 'relative',
                                    aspectRatio: '1',
                                    overflow: 'hidden',
                                    borderRadius: '10px'
                                }}
                            >
                                <Image
                                    src={`/images/insta-gallery/pic${num}.jpg`}
                                    alt="Sri Lanka Travel"
                                    fill
                                    style={{ objectFit: 'cover', transition: 'transform 0.3s ease' }}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'rgba(0,0,0,0.3)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                    onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}
                                >
                                    <i className="bi bi-instagram" style={{ color: colors.white, fontSize: '24px' }}></i>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Footer Bottom */}
                <div style={{
                    padding: '25px 0',
                    textAlign: 'center',
                    color: colors.text.lightMuted
                }}>
                    <p style={{ margin: 0 }}>
                        © 2025 <span style={{ color: colors.primary, fontWeight: '600' }}>{siteInfo.name}</span> All Rights Reserved. | Made with ❤️ in Sri Lanka
                    </p>
                </div>
            </div>
        </footer>
    );
}
