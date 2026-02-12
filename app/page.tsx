"use client";

import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollToTop from "@/components/ui/ScrollToTop";
import HeroBanner from "@/components/home/HeroBanner";
import SearchBar from "@/components/home/SearchBar";
import PopularDestinations from "@/components/home/PopularDestinations";
import WeRecommend from "@/components/home/WeRecommend";
import ClientLogos from "@/components/home/ClientLogos";
import VideoAchievement from "@/components/home/VideoAchievement";
import Services from "@/components/home/Services";
import PopularSearch from "@/components/home/PopularSearch";
import PopularTours from "@/components/home/PopularTours";
import ThreeSteps from "@/components/home/ThreeSteps";
import Testimonials from "@/components/home/Testimonials";
import Adventure from "@/components/home/Adventure";
import BlogSection from "@/components/home/BlogSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      {/* Loading Screen */}
      <LoadingScreen />

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Page Wrapper */}
      <div className="page-wraper">
        {/* Page Content */}
        <div className="page-content">
          {/* Hero Banner with Video */}
          <HeroBanner />

          {/* Search Bar */}
          <SearchBar />

          {/* Popular Destinations */}
          <PopularDestinations />

          {/* We Recommend Section */}
          <WeRecommend />

          {/* Client Logos */}
          <ClientLogos />

          {/* Video with Achievement Section */}
          <VideoAchievement />

          {/* Services Section */}
          <Services />

          {/* Popular Search */}
          <PopularSearch />

          {/* Popular Tours */}
          <PopularTours />

          {/* 3 Easy Steps Section */}
          <ThreeSteps />

          {/* Testimonials */}
          <Testimonials />

          {/* Adventure CTA */}
          <Adventure />

          {/* Blog Section */}
          <BlogSection />
        </div>

        {/* Footer */}
        <Footer />

        {/* Scroll to Top Button */}
        <ScrollToTop />
      </div>
    </>
  );
}
