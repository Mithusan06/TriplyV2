"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import colors from "@/constants/colors";

// Tourist spots with their coordinates (percentage positions on the map image)
// Adjusted for the srilankamap.jpg which has the country roughly centered
const touristSpots = [
    {
        id: 1,
        name: "Jaffna",
        description: "Historic peninsula with Hindu temples and Dutch colonial heritage",
        x: 45,
        y: 14,
        category: "Cultural",
    },
    {
        id: 2,
        name: "Anuradhapura",
        description: "Ancient sacred city with Buddhist ruins and the sacred Bo Tree",
        x: 35,
        y: 25,
        category: "Historical",
    },
    {
        id: 3,
        name: "Trincomalee",
        description: "Beautiful beaches and one of the world's finest natural harbors",
        x: 62,
        y: 28,
        category: "Beach",
    },
    {
        id: 4,
        name: "Polonnaruwa",
        description: "Medieval capital with well-preserved ancient ruins",
        x: 55,
        y: 33,
        category: "Historical",
    },
    {
        id: 5,
        name: "Sigiriya",
        description: "Iconic Lion Rock fortress with ancient frescoes",
        x: 48,
        y: 35,
        category: "Historical",
    },
    {
        id: 6,
        name: "Dambulla",
        description: "Cave temple complex with stunning Buddhist murals",
        x: 43,
        y: 38,
        category: "Cultural",
    },
    {
        id: 7,
        name: "Kandy",
        description: "Sacred city with the Temple of the Tooth Relic",
        x: 42,
        y: 50,
        category: "Cultural",
    },
    {
        id: 8,
        name: "Pinnawala",
        description: "Famous elephant orphanage and sanctuary",
        x: 35,
        y: 48,
        category: "Wildlife",
    },
    {
        id: 9,
        name: "Nuwara Eliya",
        description: "Hill country 'Little England' with tea plantations",
        x: 45,
        y: 58,
        category: "Nature",
    },
    {
        id: 10,
        name: "Ella",
        description: "Scenic mountain village with hiking trails and waterfalls",
        x: 52,
        y: 62,
        category: "Nature",
    },
    {
        id: 11,
        name: "Horton Plains",
        description: "National park with World's End cliff and endemic wildlife",
        x: 43,
        y: 62,
        category: "Nature",
    },
    {
        id: 12,
        name: "Adam's Peak",
        description: "Sacred mountain with pilgrimage trail and sunrise views",
        x: 32,
        y: 60,
        category: "Cultural",
    },
    {
        id: 13,
        name: "Colombo",
        description: "Vibrant capital city with colonial architecture and modern life",
        x: 26,
        y: 50,
        category: "City",
    },
    {
        id: 14,
        name: "Negombo",
        description: "Beach resort town with fishing culture and Dutch canals",
        x: 24,
        y: 44,
        category: "Beach",
    },
    {
        id: 15,
        name: "Galle",
        description: "UNESCO World Heritage Dutch fort and charming old town",
        x: 35,
        y: 88,
        category: "Historical",
    },
    {
        id: 16,
        name: "Unawatuna",
        description: "Popular beach destination with coral reefs",
        x: 32,
        y: 84,
        category: "Beach",
    },
    {
        id: 17,
        name: "Mirissa",
        description: "Best whale watching spot and beautiful beaches",
        x: 38,
        y: 88,
        category: "Beach",
    },
    {
        id: 18,
        name: "Yala National Park",
        description: "Premier wildlife park with leopards and elephants",
        x: 62,
        y: 78,
        category: "Wildlife",
    },
    {
        id: 19,
        name: "Udawalawe",
        description: "National park famous for elephant herds",
        x: 48,
        y: 72,
        category: "Wildlife",
    },
    {
        id: 20,
        name: "Arugam Bay",
        description: "World-class surfing destination on the east coast",
        x: 70,
        y: 58,
        category: "Beach",
    },
    {
        id: 21,
        name: "Bentota",
        description: "Luxury beach resort with water sports",
        x: 28,
        y: 62,
        category: "Beach",
    },
    {
        id: 22,
        name: "Hikkaduwa",
        description: "Coral sanctuary and beach town with nightlife",
        x: 30,
        y: 78,
        category: "Beach",
    },
    {
        id: 23,
        name: "Sinharaja Forest",
        description: "UNESCO rainforest with endemic species",
        x: 38,
        y: 72,
        category: "Nature",
    },
    {
        id: 24,
        name: "Kitulgala",
        description: "White water rafting and rainforest adventures",
        x: 33,
        y: 55,
        category: "Adventure",
    },
];

const categoryColors: Record<string, string> = {
    Cultural: colors.black,
    Historical: colors.black,
    Beach: colors.black,
    Wildlife: colors.black,
    Nature: colors.black,
    City: colors.black,
    Adventure: colors.black,
};

export default function LocationsPage() {
    const [selectedSpot, setSelectedSpot] = useState<typeof touristSpots[0] | null>(null);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    const categories = [...new Set(touristSpots.map((spot) => spot.category))];

    const filteredSpots = activeCategory
        ? touristSpots.filter((spot) => spot.category === activeCategory)
        : touristSpots;

    return (
        <div className="trv-locations-page">
            {/* Page Banner */}
            <div style={{
                background: colors.background.darkGradient,
                padding: '120px 0 60px',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ color: colors.primary, fontSize: '48px', marginBottom: '10px', fontFamily: '"Kaushan Script", cursive' }}>
                        Explore Sri Lanka
                    </h1>
                    <p style={{ color: colors.text.lightMuted, fontSize: '18px' }}>
                        Discover all the amazing tourist destinations across the Pearl of the Indian Ocean
                    </p>
                </div>
            </div>

            <div className="container" style={{ padding: '60px 20px', maxWidth: '1400px', margin: '0 auto' }}>
                {/* Category Filter */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    justifyContent: 'center',
                    marginBottom: '40px'
                }}>
                    <button
                        onClick={() => setActiveCategory(null)}
                        style={{
                            padding: '10px 20px',
                            border: 'none',
                            borderRadius: '25px',
                            cursor: 'pointer',
                            background: !activeCategory ? colors.black : '#e0e0e0',
                            color: !activeCategory ? colors.primary : colors.text.primary,
                            fontWeight: 'bold',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        All Destinations
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            style={{
                                padding: '10px 20px',
                                border: 'none',
                                borderRadius: '25px',
                                cursor: 'pointer',
                                background: activeCategory === category ? categoryColors[category] : '#e0e0e0',
                                color: activeCategory === category ? colors.primary : colors.text.primary,
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Map Container */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '40px',
                    alignItems: 'flex-start',
                    justifyContent: 'center'
                }}>
                    {/* Interactive Map with Image */}
                    <div style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '500px',
                        background: '#f5f5f5',
                        borderRadius: '20px',
                        padding: '20px',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
                    }}>
                        <h3 style={{ textAlign: 'center', color: colors.black, marginBottom: '20px', fontSize: '24px' }}>
                            🗺️ Interactive Map
                        </h3>

                        {/* Map Image Container */}
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            borderRadius: '15px',
                            overflow: 'hidden',
                            boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                        }}>
                            {/* Sri Lanka Map Image */}
                            <Image
                                src="/images/srilankamap.jpg"
                                alt="Sri Lanka Map"
                                width={500}
                                height={600}
                                style={{
                                    width: '100%',
                                    height: 'auto',
                                    display: 'block'
                                }}
                                priority
                            />

                            {/* Overlay for markers */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                pointerEvents: 'none'
                            }}>
                                {/* Tourist spot markers */}
                                {filteredSpots.map((spot) => {
                                    const isSelected = selectedSpot?.id === spot.id;
                                    return (
                                        <div
                                            key={spot.id}
                                            style={{
                                                position: 'absolute',
                                                left: `${spot.x}%`,
                                                top: `${spot.y}%`,
                                                transform: 'translate(-50%, -50%)',
                                                pointerEvents: 'auto',
                                                zIndex: isSelected ? 100 : 10
                                            }}
                                        >
                                            {/* Pulse animation ring */}
                                            {isSelected && (
                                                <div style={{
                                                    position: 'absolute',
                                                    top: '50%',
                                                    left: '50%',
                                                    transform: 'translate(-50%, -50%)',
                                                    width: '40px',
                                                    height: '40px',
                                                    borderRadius: '50%',
                                                    border: `3px solid ${categoryColors[spot.category]}`,
                                                    animation: 'pulse 1.5s ease-out infinite',
                                                    opacity: 0.6
                                                }} />
                                            )}

                                            {/* Marker pin */}
                                            <div
                                                onClick={() => setSelectedSpot(isSelected ? null : spot)}
                                                onMouseEnter={() => setSelectedSpot(spot)}
                                                style={{
                                                    width: isSelected ? '24px' : '18px',
                                                    height: isSelected ? '24px' : '18px',
                                                    borderRadius: '50%',
                                                    background: categoryColors[spot.category],
                                                    border: '3px solid #fff',
                                                    cursor: 'pointer',
                                                    transition: 'all 0.3s ease',
                                                    boxShadow: isSelected
                                                        ? `0 0 20px ${categoryColors[spot.category]}, 0 4px 15px rgba(0,0,0,0.3)`
                                                        : '0 2px 8px rgba(0,0,0,0.3)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                            >
                                                <div style={{
                                                    width: isSelected ? '8px' : '6px',
                                                    height: isSelected ? '8px' : '6px',
                                                    borderRadius: '50%',
                                                    background: '#fff'
                                                }} />
                                            </div>

                                            {/* Tooltip label */}
                                            {isSelected && (
                                                <div style={{
                                                    position: 'absolute',
                                                    bottom: '100%',
                                                    left: '50%',
                                                    transform: 'translateX(-50%)',
                                                    marginBottom: '10px',
                                                    padding: '8px 14px',
                                                    background: 'rgba(0,0,0,0.9)',
                                                    color: '#fff',
                                                    borderRadius: '8px',
                                                    fontSize: '13px',
                                                    fontWeight: 'bold',
                                                    whiteSpace: 'nowrap',
                                                    boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                                                    zIndex: 1000
                                                }}>
                                                    📍 {spot.name}
                                                    <div style={{
                                                        position: 'absolute',
                                                        bottom: '-6px',
                                                        left: '50%',
                                                        transform: 'translateX(-50%)',
                                                        width: 0,
                                                        height: 0,
                                                        borderLeft: '6px solid transparent',
                                                        borderRight: '6px solid transparent',
                                                        borderTop: '6px solid rgba(0,0,0,0.9)'
                                                    }} />
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Selected Spot Info Card */}
                        {selectedSpot && (
                            <div style={{
                                marginTop: '20px',
                                padding: '20px',
                                background: '#fff',
                                borderRadius: '15px',
                                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                                borderLeft: `5px solid ${categoryColors[selectedSpot.category]}`,
                                animation: 'slideUp 0.3s ease'
                            }}>
                                <h4 style={{ color: colors.black, marginBottom: '8px', fontSize: '22px' }}>
                                    📍 {selectedSpot.name}
                                </h4>
                                <span style={{
                                    display: 'inline-block',
                                    padding: '5px 14px',
                                    background: categoryColors[selectedSpot.category],
                                    color: '#fff',
                                    borderRadius: '15px',
                                    fontSize: '12px',
                                    marginBottom: '12px',
                                    fontWeight: 'bold'
                                }}>
                                    {selectedSpot.category}
                                </span>
                                <p style={{ color: '#666', margin: '12px 0 18px', fontSize: '15px', lineHeight: '1.6' }}>
                                    {selectedSpot.description}
                                </p>
                                <Link
                                    href={`/destinations/${selectedSpot.name.toLowerCase().replace(/\s+/g, '-')}`}
                                    style={{
                                        display: 'inline-block',
                                        padding: '12px 24px',
                                        background: colors.black,
                                        color: '#fff',
                                        borderRadius: '25px',
                                        textDecoration: 'none',
                                        fontSize: '14px',
                                        fontWeight: 'bold',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    Explore {selectedSpot.name} →
                                </Link>
                            </div>
                        )}

                        {!selectedSpot && (
                            <p style={{ textAlign: 'center', color: '#888', marginTop: '20px', fontSize: '14px' }}>
                                👆 Click or hover on markers to see destination details
                            </p>
                        )}
                    </div>

                    {/* Destinations List */}
                    <div style={{ flex: 1, minWidth: '300px', maxWidth: '600px' }}>
                        <h3 style={{ color: colors.black, marginBottom: '20px', fontSize: '24px' }}>
                            {activeCategory ? `${activeCategory} Destinations` : 'All Destinations'}
                            <span style={{ color: '#999', fontWeight: 'normal', fontSize: '18px' }}> ({filteredSpots.length})</span>
                        </h3>
                        <div style={{
                            display: 'grid',
                            gap: '15px',
                            maxHeight: '750px',
                            overflowY: 'auto',
                            paddingRight: '10px'
                        }}>
                            {filteredSpots.map((spot) => (
                                <div
                                    key={spot.id}
                                    style={{
                                        padding: '20px',
                                        background: selectedSpot?.id === spot.id ? colors.primaryLight : '#fff',
                                        borderRadius: '15px',
                                        boxShadow: selectedSpot?.id === spot.id
                                            ? '0 8px 25px rgba(26,26,26,0.2)'
                                            : '0 3px 15px rgba(0,0,0,0.08)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease',
                                        borderLeft: `5px solid ${categoryColors[spot.category]}`,
                                        transform: selectedSpot?.id === spot.id ? 'translateX(5px)' : 'translateX(0)'
                                    }}
                                    onMouseEnter={() => setSelectedSpot(spot)}
                                    onMouseLeave={() => setSelectedSpot(null)}
                                    onClick={() => setSelectedSpot(spot)}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                                        <div>
                                            <h4 style={{ color: colors.black, marginBottom: '8px', fontSize: '18px' }}>📍 {spot.name}</h4>
                                            <span style={{
                                                display: 'inline-block',
                                                padding: '4px 12px',
                                                background: categoryColors[spot.category],
                                                color: '#fff',
                                                borderRadius: '12px',
                                                fontSize: '11px',
                                                fontWeight: 'bold'
                                            }}>
                                                {spot.category}
                                            </span>
                                        </div>
                                        <Link
                                            href={`/destinations/${spot.name.toLowerCase().replace(/\s+/g, '-')}`}
                                            style={{
                                                padding: '10px 18px',
                                                background: selectedSpot?.id === spot.id ? colors.black : '#f0f0f0',
                                                color: selectedSpot?.id === spot.id ? '#fff' : colors.black,
                                                borderRadius: '20px',
                                                fontSize: '12px',
                                                textDecoration: 'none',
                                                whiteSpace: 'nowrap',
                                                fontWeight: 'bold',
                                                transition: 'all 0.3s ease'
                                            }}
                                        >
                                            View Details →
                                        </Link>
                                    </div>
                                    <p style={{ color: '#666', margin: '12px 0 0', fontSize: '14px', lineHeight: '1.5' }}>
                                        {spot.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Legend */}
                <div style={{
                    marginTop: '50px',
                    padding: '25px',
                    background: 'linear-gradient(135deg, #f9f9f9 0%, #f0f0f0 100%)',
                    borderRadius: '20px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '15px',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <span style={{ fontWeight: 'bold', color: colors.black, fontSize: '16px' }}>🏷️ Categories:</span>
                    {categories.map((category) => (
                        <div
                            key={category}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 16px',
                                background: activeCategory === category ? categoryColors[category] : '#fff',
                                color: activeCategory === category ? '#fff' : '#333',
                                borderRadius: '20px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                border: `2px solid ${categoryColors[category]}`
                            }}
                            onClick={() => setActiveCategory(activeCategory === category ? null : category)}
                        >
                            <div style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                background: activeCategory === category ? '#fff' : categoryColors[category]
                            }} />
                            <span style={{ fontSize: '14px', fontWeight: '600' }}>{category}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                @keyframes pulse {
                    0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
                    100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
