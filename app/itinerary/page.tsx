"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import colors from "@/constants/colors";

// Available destinations for selection
const availableDestinations = [
    { id: "colombo", name: "Colombo", image: "/images/destinations/style1/pic1.jpg", category: "City", duration: "1-2 days" },
    { id: "sigiriya", name: "Sigiriya", image: "/images/destinations/style1/pic2.jpg", category: "Cultural", duration: "1 day" },
    { id: "kandy", name: "Kandy", image: "/images/destinations/style1/pic3.jpg", category: "Cultural", duration: "1-2 days" },
    { id: "ella", name: "Ella", image: "/images/destinations/style1/pic4.jpg", category: "Nature", duration: "2-3 days" },
    { id: "galle", name: "Galle", image: "/images/destinations/style1/pic5.jpg", category: "Historical", duration: "1-2 days" },
    { id: "mirissa", name: "Mirissa", image: "/images/destinations/style1/pic6.jpg", category: "Beach", duration: "2-3 days" },
    { id: "yala", name: "Yala National Park", image: "/images/tour/style1/pic1.jpg", category: "Wildlife", duration: "1-2 days" },
    { id: "nuwara-eliya", name: "Nuwara Eliya", image: "/images/tour/style1/pic2.jpg", category: "Nature", duration: "1-2 days" },
    { id: "anuradhapura", name: "Anuradhapura", image: "/images/tour/style1/pic3.jpg", category: "Historical", duration: "1 day" },
    { id: "polonnaruwa", name: "Polonnaruwa", image: "/images/tour/style1/pic4.jpg", category: "Historical", duration: "1 day" },
    { id: "dambulla", name: "Dambulla", image: "/images/tour/style1/pic5.jpg", category: "Cultural", duration: "Half day" },
    { id: "trincomalee", name: "Trincomalee", image: "/images/tour/style1/pic6.jpg", category: "Beach", duration: "2-3 days" },
    { id: "bentota", name: "Bentota", image: "/images/tour/style1/pic1.jpg", category: "Beach", duration: "2-3 days" },
    { id: "hikkaduwa", name: "Hikkaduwa", image: "/images/tour/style1/pic2.jpg", category: "Beach", duration: "1-2 days" },
    { id: "udawalawe", name: "Udawalawe", image: "/images/tour/style1/pic3.jpg", category: "Wildlife", duration: "1 day" },
];

// Activities for each destination
const destinationActivities: Record<string, string[]> = {
    "colombo": ["City Tour", "Shopping at Pettah", "Gangaramaya Temple", "Galle Face Green", "National Museum"],
    "sigiriya": ["Climb Lion Rock", "Frescoes viewing", "Water Gardens", "Pidurangala Rock", "Village Safari"],
    "kandy": ["Temple of the Tooth", "Botanical Gardens", "Cultural Show", "Lake Walk", "Tea Factory Visit"],
    "ella": ["Nine Arch Bridge", "Little Adam's Peak", "Ravana Falls", "Train Ride", "Cooking Class"],
    "galle": ["Fort Walk", "Dutch Church", "Maritime Museum", "Beach Time", "Turtle Hatchery"],
    "mirissa": ["Whale Watching", "Beach Relaxation", "Coconut Tree Hill", "Snorkeling", "Sunset Cruise"],
    "yala": ["Morning Safari", "Evening Safari", "Bird Watching", "Leopard Spotting", "Photography Tour"],
    "nuwara-eliya": ["Tea Plantation Tour", "Gregory Lake", "Horton Plains Trek", "Strawberry Farm", "Golf Course"],
    "anuradhapura": ["Sacred Bo Tree", "Ruwanwelisaya Stupa", "Ancient Ruins", "Mihintale", "Isurumuniya"],
    "polonnaruwa": ["Ancient City Tour", "Gal Vihara", "Royal Palace", "Parakrama Samudra", "Cycling Tour"],
    "dambulla": ["Cave Temple", "Golden Buddha", "Panoramic Views", "Spice Garden", "Vegetable Market"],
    "trincomalee": ["Nilaveli Beach", "Pigeon Island", "Koneswaram Temple", "Hot Springs", "Whale Watching"],
    "bentota": ["Water Sports", "River Safari", "Beach Relaxation", "Turtle Conservation", "Brief Garden"],
    "hikkaduwa": ["Coral Reef Snorkeling", "Turtle Beach", "Surfing", "Nightlife", "Glass Bottom Boat"],
    "udawalawe": ["Elephant Safari", "Elephant Transit Home", "Bird Watching", "Reservoir Views", "Nature Walk"],
};

// Accommodation types
const accommodationTypes = [
    { id: "budget", name: "Budget", pricePerNight: 30, description: "Guesthouses & Hostels" },
    { id: "mid-range", name: "Mid-Range", pricePerNight: 80, description: "3-Star Hotels & Boutiques" },
    { id: "luxury", name: "Luxury", pricePerNight: 200, description: "5-Star Resorts & Villas" },
];

// Travel styles
const travelStyles = [
    { id: "adventure", name: "Adventure", icon: "🏔️" },
    { id: "relaxation", name: "Relaxation", icon: "🏖️" },
    { id: "cultural", name: "Cultural", icon: "🏛️" },
    { id: "wildlife", name: "Wildlife", icon: "🦁" },
    { id: "romantic", name: "Romantic", icon: "💕" },
    { id: "family", name: "Family", icon: "👨‍👩‍👧‍👦" },
];

interface ItineraryDay {
    day: number;
    destination: string;
    activities: string[];
    accommodation: string;
    notes: string;
}

export default function ItineraryPage() {
    const [step, setStep] = useState(1);
    const [tripName, setTripName] = useState("");
    const [startDate, setStartDate] = useState("");
    const [numberOfDays, setNumberOfDays] = useState(7);
    const [numberOfTravelers, setNumberOfTravelers] = useState(2);
    const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
    const [selectedAccommodation, setSelectedAccommodation] = useState("mid-range");
    const [selectedDestinations, setSelectedDestinations] = useState<string[]>([]);
    const [itinerary, setItinerary] = useState<ItineraryDay[]>([]);
    const [showItinerary, setShowItinerary] = useState(false);

    const toggleStyle = (styleId: string) => {
        setSelectedStyles(prev =>
            prev.includes(styleId)
                ? prev.filter(s => s !== styleId)
                : [...prev, styleId]
        );
    };

    const toggleDestination = (destId: string) => {
        setSelectedDestinations(prev =>
            prev.includes(destId)
                ? prev.filter(d => d !== destId)
                : [...prev, destId]
        );
    };

    const generateItinerary = () => {
        const days: ItineraryDay[] = [];
        const daysPerDestination = Math.ceil(numberOfDays / selectedDestinations.length);

        let dayCount = 1;
        selectedDestinations.forEach((destId, index) => {
            const dest = availableDestinations.find(d => d.id === destId);
            const activities = destinationActivities[destId] || [];
            const daysForThis = index === selectedDestinations.length - 1
                ? numberOfDays - dayCount + 1
                : Math.min(daysPerDestination, numberOfDays - dayCount + 1);

            for (let i = 0; i < daysForThis && dayCount <= numberOfDays; i++) {
                days.push({
                    day: dayCount,
                    destination: dest?.name || destId,
                    activities: activities.slice(i * 2, (i * 2) + 3),
                    accommodation: accommodationTypes.find(a => a.id === selectedAccommodation)?.name || "Mid-Range",
                    notes: ""
                });
                dayCount++;
            }
        });

        setItinerary(days);
        setShowItinerary(true);
    };

    const updateDayNotes = (dayIndex: number, notes: string) => {
        setItinerary(prev => prev.map((day, i) =>
            i === dayIndex ? { ...day, notes } : day
        ));
    };

    const calculateEstimatedCost = () => {
        const accommodation = accommodationTypes.find(a => a.id === selectedAccommodation);
        const perNight = accommodation?.pricePerNight || 80;
        const accommodationCost = perNight * numberOfDays * Math.ceil(numberOfTravelers / 2);
        const transportCost = selectedDestinations.length * 50 * numberOfTravelers;
        const activityCost = numberOfDays * 30 * numberOfTravelers;
        const foodCost = numberOfDays * 25 * numberOfTravelers;
        return accommodationCost + transportCost + activityCost + foodCost;
    };

    return (
        <div className="trv-itinerary-page">
            {/* Page Banner */}
            <div style={{
                background: colors.background.darkGradient,
                padding: '120px 0 60px',
                textAlign: 'center'
            }}>
                <div className="container">
                    <h1 style={{ color: colors.primary, fontSize: '48px', marginBottom: '10px', fontFamily: '"Kaushan Script", cursive' }}>
                        Build Your Dream Itinerary
                    </h1>
                    <p style={{ color: colors.text.lightMuted, fontSize: '18px' }}>
                        Create a personalized travel plan for your Sri Lanka adventure
                    </p>
                </div>
            </div>

            <div className="container" style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
                {!showItinerary ? (
                    <>
                        {/* Progress Steps */}
                        <div style={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '10px',
                            marginBottom: '50px',
                            flexWrap: 'wrap'
                        }}>
                            {[1, 2, 3, 4].map((s) => (
                                <div
                                    key={s}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px'
                                    }}
                                >
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: step >= s ? colors.black : '#e0e0e0',
                                        color: step >= s ? colors.primary : colors.text.muted,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 'bold',
                                        transition: 'all 0.3s ease',
                                        border: step >= s ? `2px solid ${colors.primary}` : '2px solid transparent'
                                    }}>
                                        {step > s ? '✓' : s}
                                    </div>
                                    <span style={{
                                        color: step >= s ? colors.text.primary : colors.text.muted,
                                        fontWeight: step === s ? 'bold' : 'normal',
                                        fontSize: '14px'
                                    }}>
                                        {s === 1 && "Trip Details"}
                                        {s === 2 && "Travel Style"}
                                        {s === 3 && "Destinations"}
                                        {s === 4 && "Review"}
                                    </span>
                                    {s < 4 && <div style={{ width: '40px', height: '2px', background: step > s ? colors.black : '#e0e0e0' }} />}
                                </div>
                            ))}
                        </div>

                        {/* Step 1: Trip Details */}
                        {step === 1 && (
                            <div style={{
                                background: colors.card.bg,
                                borderRadius: '25px',
                                padding: '40px',
                                boxShadow: colors.shadow.medium,
                                border: `1px solid ${colors.border.medium}`
                            }}>
                                <h2 style={{ color: colors.text.primary, marginBottom: '30px', fontSize: '28px' }}>
                                    📋 Tell Us About Your Trip
                                </h2>

                                <div style={{ display: 'grid', gap: '25px' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text.primary }}>
                                            Trip Name
                                        </label>
                                        <input
                                            type="text"
                                            value={tripName}
                                            onChange={(e) => setTripName(e.target.value)}
                                            placeholder="e.g., My Sri Lanka Adventure"
                                            style={{
                                                width: '100%',
                                                padding: '15px 20px',
                                                borderRadius: '12px',
                                                border: `2px solid ${colors.border.medium}`,
                                                fontSize: '16px',
                                                outline: 'none',
                                                transition: 'border-color 0.3s ease'
                                            }}
                                        />
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text.primary }}>
                                                Start Date
                                            </label>
                                            <input
                                                type="date"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                style={{
                                                    width: '100%',
                                                    padding: '15px 20px',
                                                    borderRadius: '12px',
                                                    border: `2px solid ${colors.border.medium}`,
                                                    fontSize: '16px',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text.primary }}>
                                                Number of Days
                                            </label>
                                            <input
                                                type="number"
                                                value={numberOfDays}
                                                onChange={(e) => setNumberOfDays(Math.max(1, parseInt(e.target.value) || 1))}
                                                min="1"
                                                max="30"
                                                style={{
                                                    width: '100%',
                                                    padding: '15px 20px',
                                                    borderRadius: '12px',
                                                    border: `2px solid ${colors.border.medium}`,
                                                    fontSize: '16px',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>

                                        <div>
                                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text.primary }}>
                                                Number of Travelers
                                            </label>
                                            <input
                                                type="number"
                                                value={numberOfTravelers}
                                                onChange={(e) => setNumberOfTravelers(Math.max(1, parseInt(e.target.value) || 1))}
                                                min="1"
                                                max="20"
                                                style={{
                                                    width: '100%',
                                                    padding: '15px 20px',
                                                    borderRadius: '12px',
                                                    border: `2px solid ${colors.border.medium}`,
                                                    fontSize: '16px',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label style={{ display: 'block', marginBottom: '15px', fontWeight: '600', color: colors.text.primary }}>
                                            Accommodation Preference
                                        </label>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '15px' }}>
                                            {accommodationTypes.map((acc) => (
                                                <div
                                                    key={acc.id}
                                                    onClick={() => setSelectedAccommodation(acc.id)}
                                                    style={{
                                                        padding: '20px',
                                                        borderRadius: '15px',
                                                        border: selectedAccommodation === acc.id ? `3px solid ${colors.primary}` : `2px solid ${colors.border.medium}`,
                                                        background: selectedAccommodation === acc.id ? colors.primaryLight : colors.white,
                                                        cursor: 'pointer',
                                                        textAlign: 'center',
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                >
                                                    <h4 style={{ margin: 0, color: colors.text.primary }}>{acc.name}</h4>
                                                    <p style={{ margin: '5px 0', fontSize: '13px', color: colors.text.secondary }}>{acc.description}</p>
                                                    <p style={{ margin: 0, fontWeight: 'bold', color: colors.text.primary }}>${acc.pricePerNight}/night</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!tripName || !startDate}
                                    style={{
                                        marginTop: '30px',
                                        padding: '15px 40px',
                                        background: tripName && startDate ? colors.button.primary.bg : '#ccc',
                                        color: tripName && startDate ? colors.button.primary.text : colors.white,
                                        border: 'none',
                                        borderRadius: '25px',
                                        fontSize: '16px',
                                        fontWeight: 'bold',
                                        cursor: tripName && startDate ? 'pointer' : 'not-allowed',
                                        float: 'right'
                                    }}
                                >
                                    Next: Travel Style →
                                </button>
                            </div>
                        )}

                        {/* Step 2: Travel Style */}
                        {step === 2 && (
                            <div style={{
                                background: colors.card.bg,
                                borderRadius: '25px',
                                padding: '40px',
                                boxShadow: colors.shadow.medium,
                                border: `1px solid ${colors.border.medium}`
                            }}>
                                <h2 style={{ color: colors.text.primary, marginBottom: '30px', fontSize: '28px' }}>
                                    🎯 What's Your Travel Style?
                                </h2>
                                <p style={{ color: colors.text.secondary, marginBottom: '30px' }}>Select all that apply to personalize your experience</p>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
                                    {travelStyles.map((style) => (
                                        <div
                                            key={style.id}
                                            onClick={() => toggleStyle(style.id)}
                                            style={{
                                                padding: '30px 20px',
                                                borderRadius: '20px',
                                                border: selectedStyles.includes(style.id) ? `3px solid ${colors.primary}` : `2px solid ${colors.border.medium}`,
                                                background: selectedStyles.includes(style.id) ? colors.primaryLight : colors.white,
                                                cursor: 'pointer',
                                                textAlign: 'center',
                                                transition: 'all 0.3s ease',
                                                transform: selectedStyles.includes(style.id) ? 'scale(1.05)' : 'scale(1)'
                                            }}
                                        >
                                            <div style={{ fontSize: '40px', marginBottom: '10px' }}>{style.icon}</div>
                                            <h4 style={{ margin: 0, color: colors.text.primary }}>{style.name}</h4>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                                    <button
                                        onClick={() => setStep(1)}
                                        style={{
                                            padding: '15px 40px',
                                            background: '#f0f0f0',
                                            color: colors.text.primary,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        onClick={() => setStep(3)}
                                        disabled={selectedStyles.length === 0}
                                        style={{
                                            padding: '15px 40px',
                                            background: selectedStyles.length > 0 ? colors.button.primary.bg : '#ccc',
                                            color: selectedStyles.length > 0 ? colors.button.primary.text : colors.white,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: selectedStyles.length > 0 ? 'pointer' : 'not-allowed'
                                        }}
                                    >
                                        Next: Destinations →
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Destinations */}
                        {step === 3 && (
                            <div style={{
                                background: colors.card.bg,
                                borderRadius: '25px',
                                padding: '40px',
                                boxShadow: colors.shadow.medium,
                                border: `1px solid ${colors.border.medium}`
                            }}>
                                <h2 style={{ color: colors.text.primary, marginBottom: '10px', fontSize: '28px' }}>
                                    📍 Choose Your Destinations
                                </h2>
                                <p style={{ color: colors.text.secondary, marginBottom: '30px' }}>
                                    Select the places you want to visit ({selectedDestinations.length} selected)
                                </p>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
                                    {availableDestinations.map((dest) => (
                                        <div
                                            key={dest.id}
                                            onClick={() => toggleDestination(dest.id)}
                                            style={{
                                                borderRadius: '15px',
                                                overflow: 'hidden',
                                                border: selectedDestinations.includes(dest.id) ? `3px solid ${colors.primary}` : `2px solid ${colors.border.medium}`,
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                transform: selectedDestinations.includes(dest.id) ? 'scale(1.02)' : 'scale(1)',
                                                position: 'relative'
                                            }}
                                        >
                                            <div style={{ position: 'relative', height: '120px' }}>
                                                <Image
                                                    src={dest.image}
                                                    alt={dest.name}
                                                    fill
                                                    style={{ objectFit: 'cover' }}
                                                />
                                                {selectedDestinations.includes(dest.id) && (
                                                    <div style={{
                                                        position: 'absolute',
                                                        top: '10px',
                                                        right: '10px',
                                                        background: colors.badge.bg,
                                                        color: colors.badge.text,
                                                        width: '30px',
                                                        height: '30px',
                                                        borderRadius: '50%',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        fontWeight: 'bold'
                                                    }}>
                                                        ✓
                                                    </div>
                                                )}
                                                <span style={{
                                                    position: 'absolute',
                                                    bottom: '10px',
                                                    left: '10px',
                                                    background: colors.badge.bg,
                                                    color: colors.badge.text,
                                                    padding: '3px 10px',
                                                    borderRadius: '10px',
                                                    fontSize: '11px',
                                                    fontWeight: 'bold'
                                                }}>
                                                    {dest.category}
                                                </span>
                                            </div>
                                            <div style={{ padding: '15px', background: selectedDestinations.includes(dest.id) ? colors.primaryLight : colors.white }}>
                                                <h4 style={{ margin: 0, color: colors.text.primary, fontSize: '16px' }}>{dest.name}</h4>
                                                <p style={{ margin: '5px 0 0', fontSize: '12px', color: colors.text.muted }}>{dest.duration}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
                                    <button
                                        onClick={() => setStep(2)}
                                        style={{
                                            padding: '15px 40px',
                                            background: '#f0f0f0',
                                            color: colors.text.primary,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        onClick={() => setStep(4)}
                                        disabled={selectedDestinations.length === 0}
                                        style={{
                                            padding: '15px 40px',
                                            background: selectedDestinations.length > 0 ? colors.button.primary.bg : '#ccc',
                                            color: selectedDestinations.length > 0 ? colors.button.primary.text : colors.white,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: selectedDestinations.length > 0 ? 'pointer' : 'not-allowed'
                                        }}
                                    >
                                        Next: Review →
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Review */}
                        {step === 4 && (
                            <div style={{
                                background: colors.card.bg,
                                borderRadius: '25px',
                                padding: '40px',
                                boxShadow: colors.shadow.medium,
                                border: `1px solid ${colors.border.medium}`
                            }}>
                                <h2 style={{ color: colors.text.primary, marginBottom: '30px', fontSize: '28px' }}>
                                    ✅ Review Your Trip
                                </h2>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginBottom: '40px' }}>
                                    <div style={{ padding: '25px', background: colors.background.muted, borderRadius: '15px', border: `1px solid ${colors.border.medium}` }}>
                                        <h4 style={{ color: colors.text.primary, marginBottom: '15px' }}>📋 Trip Details</h4>
                                        <p><strong>Name:</strong> {tripName}</p>
                                        <p><strong>Start Date:</strong> {startDate}</p>
                                        <p><strong>Duration:</strong> {numberOfDays} days</p>
                                        <p><strong>Travelers:</strong> {numberOfTravelers}</p>
                                        <p><strong>Accommodation:</strong> {accommodationTypes.find(a => a.id === selectedAccommodation)?.name}</p>
                                    </div>

                                    <div style={{ padding: '25px', background: colors.background.muted, borderRadius: '15px', border: `1px solid ${colors.border.medium}` }}>
                                        <h4 style={{ color: colors.text.primary, marginBottom: '15px' }}>🎯 Travel Styles</h4>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                            {selectedStyles.map(styleId => {
                                                const style = travelStyles.find(s => s.id === styleId);
                                                return (
                                                    <span key={styleId} style={{
                                                        background: colors.badge.bg,
                                                        color: colors.badge.text,
                                                        padding: '8px 15px',
                                                        borderRadius: '20px',
                                                        fontSize: '14px'
                                                    }}>
                                                        {style?.icon} {style?.name}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div style={{ padding: '25px', background: colors.background.muted, borderRadius: '15px', border: `1px solid ${colors.border.medium}` }}>
                                        <h4 style={{ color: colors.text.primary, marginBottom: '15px' }}>📍 Destinations ({selectedDestinations.length})</h4>
                                        <ul style={{ margin: 0, paddingLeft: '20px' }}>
                                            {selectedDestinations.map(destId => {
                                                const dest = availableDestinations.find(d => d.id === destId);
                                                return <li key={destId} style={{ marginBottom: '5px' }}>{dest?.name}</li>;
                                            })}
                                        </ul>
                                    </div>

                                    <div style={{ padding: '25px', background: colors.background.dark, borderRadius: '15px', color: colors.white }}>
                                        <h4 style={{ marginBottom: '15px', color: colors.primary }}>💰 Estimated Cost</h4>
                                        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '10px', color: colors.primary }}>
                                            ${calculateEstimatedCost().toLocaleString()}
                                        </div>
                                        <p style={{ fontSize: '14px', opacity: 0.8 }}>
                                            Total for {numberOfTravelers} traveler(s), {numberOfDays} days
                                        </p>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px' }}>
                                    <button
                                        onClick={() => setStep(3)}
                                        style={{
                                            padding: '15px 40px',
                                            background: '#f0f0f0',
                                            color: colors.text.primary,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '16px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ← Back
                                    </button>
                                    <button
                                        onClick={generateItinerary}
                                        style={{
                                            padding: '15px 50px',
                                            background: colors.button.secondary.bg,
                                            color: colors.button.secondary.text,
                                            border: 'none',
                                            borderRadius: '25px',
                                            fontSize: '18px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            boxShadow: colors.shadow.accent
                                        }}
                                    >
                                        🎉 Generate My Itinerary
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    /* Generated Itinerary View */
                    <div>
                        <div style={{
                            background: colors.card.bg,
                            borderRadius: '25px',
                            padding: '40px',
                            boxShadow: colors.shadow.medium,
                            marginBottom: '30px',
                            border: `1px solid ${colors.border.medium}`
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '30px' }}>
                                <div>
                                    <h2 style={{ color: colors.text.primary, margin: 0, fontSize: '32px' }}>🎉 {tripName}</h2>
                                    <p style={{ color: colors.text.secondary, margin: '10px 0 0' }}>
                                        {numberOfDays} days • {numberOfTravelers} travelers • Starting {startDate}
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowItinerary(false);
                                        setStep(1);
                                    }}
                                    style={{
                                        padding: '12px 25px',
                                        background: '#f0f0f0',
                                        color: colors.text.primary,
                                        border: 'none',
                                        borderRadius: '20px',
                                        fontSize: '14px',
                                        fontWeight: 'bold',
                                        cursor: 'pointer'
                                    }}
                                >
                                    ← Create New Itinerary
                                </button>
                            </div>

                            <div style={{
                                display: 'flex',
                                gap: '20px',
                                padding: '20px',
                                background: colors.background.dark,
                                borderRadius: '15px',
                                color: colors.white,
                                flexWrap: 'wrap',
                                justifyContent: 'space-around'
                            }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>{numberOfDays}</div>
                                    <div style={{ fontSize: '14px', opacity: 0.8 }}>Days</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>{selectedDestinations.length}</div>
                                    <div style={{ fontSize: '14px', opacity: 0.8 }}>Destinations</div>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary }}>${calculateEstimatedCost().toLocaleString()}</div>
                                    <div style={{ fontSize: '14px', opacity: 0.8 }}>Est. Total</div>
                                </div>
                            </div>
                        </div>

                        {/* Day by Day */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {itinerary.map((day, index) => (
                                <div
                                    key={index}
                                    style={{
                                        background: colors.card.bg,
                                        borderRadius: '20px',
                                        overflow: 'hidden',
                                        boxShadow: colors.shadow.light,
                                        border: `1px solid ${colors.border.medium}`
                                    }}
                                >
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '20px',
                                        padding: '25px',
                                        borderBottom: '1px solid #f0f0f0'
                                    }}>
                                        <div style={{
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: colors.background.dark,
                                            color: colors.primary,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <span style={{ fontSize: '12px' }}>DAY</span>
                                            <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{day.day}</span>
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <h3 style={{ margin: 0, color: colors.text.primary, fontSize: '22px' }}>📍 {day.destination}</h3>
                                            <p style={{ margin: '5px 0 0', color: colors.text.muted, fontSize: '14px' }}>{day.accommodation} Accommodation</p>
                                        </div>
                                    </div>

                                    <div style={{ padding: '25px' }}>
                                        <h4 style={{ color: colors.text.primary, marginBottom: '15px', fontSize: '16px' }}>Activities:</h4>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
                                            {day.activities.map((activity, i) => (
                                                <span
                                                    key={i}
                                                    style={{
                                                        background: colors.primaryLight,
                                                        color: colors.text.primary,
                                                        padding: '8px 15px',
                                                        borderRadius: '20px',
                                                        fontSize: '13px',
                                                        fontWeight: '500',
                                                        border: `1px solid ${colors.primary}`
                                                    }}
                                                >
                                                    {activity}
                                                </span>
                                            ))}
                                        </div>

                                        <div>
                                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: colors.text.secondary, fontSize: '14px' }}>
                                                ✏️ Add your notes:
                                            </label>
                                            <textarea
                                                value={day.notes}
                                                onChange={(e) => updateDayNotes(index, e.target.value)}
                                                placeholder="Add personal notes, reminders, or special requests..."
                                                style={{
                                                    width: '100%',
                                                    padding: '15px',
                                                    borderRadius: '12px',
                                                    border: `2px solid ${colors.border.medium}`,
                                                    fontSize: '14px',
                                                    minHeight: '80px',
                                                    resize: 'vertical',
                                                    outline: 'none'
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div style={{
                            marginTop: '40px',
                            padding: '30px',
                            background: colors.background.dark,
                            borderRadius: '20px',
                            display: 'flex',
                            justifyContent: 'center',
                            gap: '20px',
                            flexWrap: 'wrap'
                        }}>
                            <button
                                onClick={() => window.print()}
                                style={{
                                    padding: '15px 30px',
                                    background: 'transparent',
                                    color: colors.white,
                                    border: `2px solid ${colors.white}`,
                                    borderRadius: '25px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer'
                                }}
                            >
                                🖨️ Print Itinerary
                            </button>
                            <Link
                                href="/contact"
                                style={{
                                    padding: '15px 40px',
                                    background: colors.primary,
                                    color: colors.black,
                                    borderRadius: '25px',
                                    textDecoration: 'none',
                                    fontSize: '16px',
                                    fontWeight: 'bold'
                                }}
                            >
                                📞 Contact Us to Book
                            </Link>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                @media (max-width: 767px) {
                    h1 { font-size: 32px !important; }
                    h2 { font-size: 24px !important; }
                }
            `}</style>
        </div>
    );
}
