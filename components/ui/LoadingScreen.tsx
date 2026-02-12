"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Hide loader after a short delay to allow content to render
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    if (!isLoading) return null;

    return (
        <div className="loading-area" style={{ opacity: isLoading ? 1 : 0, transition: 'opacity 0.5s' }}>
            <div className="loading-box"></div>
            <div className="loading-pic">
                <figure className="loader">
                    <div className="dot white"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                </figure>
            </div>
        </div>
    );
}
