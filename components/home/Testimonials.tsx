"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { testimonials } from "@/constants";
import colors from "@/constants/colors";

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Auto-rotate testimonials
    useEffect(() => {
        if (!isAutoPlaying) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying]);

    const handleDotClick = (index: number) => {
        setActiveIndex(index);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    return (
        <section style={{
            background: colors.background.darkGradient,
            padding: '100px 0',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background decorations */}
            <div style={{
                position: 'absolute',
                top: '-100px',
                right: '-100px',
                width: '400px',
                height: '400px',
                background: `radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%)`,
                borderRadius: '50%'
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-150px',
                left: '-150px',
                width: '500px',
                height: '500px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
                borderRadius: '50%'
            }} />

            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 1 }}>
                {/* Section Header */}
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <span style={{
                        display: 'inline-block',
                        background: 'rgba(255,215,0,0.2)',
                        color: colors.primary,
                        padding: '8px 20px',
                        borderRadius: '25px',
                        fontSize: '14px',
                        fontWeight: '600',
                        marginBottom: '20px',
                        letterSpacing: '1px'
                    }}>
                        ✨ TESTIMONIALS
                    </span>
                    <h2 style={{
                        color: colors.white,
                        fontSize: '48px',
                        fontWeight: '700',
                        marginBottom: '15px',
                        lineHeight: '1.2'
                    }}>
                        What Our <span style={{ color: colors.primary }}>Travelers</span> Say
                    </h2>
                    <p style={{ color: colors.text.lightMuted, fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
                        Real stories from travelers who explored Sri Lanka with us
                    </p>
                </div>

                {/* Main Testimonial Display */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr',
                    gap: '40px',
                    alignItems: 'center'
                }}>
                    {/* Featured Testimonial Card */}
                    <div style={{
                        background: 'rgba(255,255,255,0.05)',
                        backdropFilter: 'blur(20px)',
                        borderRadius: '30px',
                        padding: '50px',
                        border: `1px solid rgba(255,215,0,0.2)`,
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Quote decoration */}
                        <div style={{
                            position: 'absolute',
                            top: '30px',
                            right: '40px',
                            fontSize: '120px',
                            color: 'rgba(255,215,0,0.15)',
                            fontFamily: 'Georgia, serif',
                            lineHeight: '1'
                        }}>
                            "
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '30px',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            {/* Stars */}
                            <div style={{ display: 'flex', gap: '5px' }}>
                                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                    <span key={i} style={{ color: colors.star, fontSize: '24px' }}>★</span>
                                ))}
                            </div>

                            {/* Testimonial Text */}
                            <p style={{
                                color: colors.white,
                                fontSize: '24px',
                                lineHeight: '1.8',
                                fontWeight: '300',
                                fontStyle: 'italic',
                                maxWidth: '800px'
                            }}>
                                "{testimonials[activeIndex].text}"
                            </p>

                            {/* Author Info */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '20px',
                                marginTop: '20px'
                            }}>
                                {/* Avatar */}
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    border: `3px solid ${colors.primary}`,
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                                }}>
                                    <Image
                                        src={`/images/trv-testimonial2/${testimonials[activeIndex].image}`}
                                        alt={testimonials[activeIndex].name}
                                        width={70}
                                        height={70}
                                        style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                    />
                                </div>
                                <div>
                                    <h4 style={{
                                        color: colors.white,
                                        fontSize: '20px',
                                        fontWeight: '600',
                                        marginBottom: '5px'
                                    }}>
                                        {testimonials[activeIndex].name}
                                    </h4>
                                    <p style={{
                                        color: colors.primary,
                                        fontSize: '14px',
                                        fontWeight: '500'
                                    }}>
                                        {testimonials[activeIndex].position}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Thumbnail Navigation */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '20px',
                        flexWrap: 'wrap'
                    }}>
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                onClick={() => handleDotClick(index)}
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    overflow: 'hidden',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    border: activeIndex === index ? `3px solid ${colors.primary}` : '3px solid transparent',
                                    opacity: activeIndex === index ? 1 : 0.5,
                                    transform: activeIndex === index ? 'scale(1.1)' : 'scale(1)',
                                    boxShadow: activeIndex === index ? colors.shadow.accent : 'none'
                                }}
                            >
                                <Image
                                    src={`/images/trv-testimonial2/${testimonial.image}`}
                                    alt={testimonial.name}
                                    width={80}
                                    height={80}
                                    style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Progress Dots */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '12px',
                        marginTop: '20px'
                    }}>
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => handleDotClick(index)}
                                style={{
                                    width: activeIndex === index ? '40px' : '12px',
                                    height: '12px',
                                    borderRadius: '6px',
                                    border: 'none',
                                    background: activeIndex === index ? colors.primary : 'rgba(255,255,255,0.3)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Stats Row */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '30px',
                    marginTop: '80px',
                    paddingTop: '60px',
                    borderTop: `1px solid rgba(255,215,0,0.2)`
                }}>
                    {[
                        { number: '15,000+', label: 'Happy Travelers' },
                        { number: '4.9/5', label: 'Average Rating' },
                        { number: '50+', label: 'Destinations' },
                        { number: '12+', label: 'Years Experience' }
                    ].map((stat, index) => (
                        <div key={index} style={{ textAlign: 'center' }}>
                            <div style={{
                                color: colors.primary,
                                fontSize: '36px',
                                fontWeight: '700',
                                marginBottom: '10px'
                            }}>
                                {stat.number}
                            </div>
                            <div style={{
                                color: colors.text.lightMuted,
                                fontSize: '14px',
                                fontWeight: '500'
                            }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 767px) {
                    section {
                        padding: 60px 0 !important;
                    }
                    h2 {
                        font-size: 32px !important;
                    }
                    p {
                        font-size: 18px !important;
                    }
                }
            `}</style>
        </section>
    );
}
