"use client";

import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/constants";

export default function BlogSection() {
    return (
        <div className="trv-blog-all-style p-t120 p-b90">
            <div className="container">
                {/* Title */}
                <div className="row trv-column-style-head">
                    <div className="col-xl-4 col-lg-6 col-md-12">
                        <div className="section-head trv-head-title-wrap left-position">
                            <h2 className="trv-head-title">
                                Sri Lanka <span className="site-text-yellow">Travel Blog</span>
                            </h2>
                            <div className="trv-head-discription">
                                Tips, guides, and stories to help you plan your perfect Sri Lanka adventure
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-8 col-lg-6 col-md-12">
                        <div className="trv-column-style-head-btn">
                            <Link href="/blog" className="site-button butn-bg-shape">
                                Read All Articles
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="section-content">
                    <div className="row d-flex justify-content-center">
                        {/* Column 1 - Blog Cards */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            {blogs.map((blog, index) => (
                                <div className="trv-blog-st1" key={index}>
                                    <div className="trv-post-media">
                                        <Link href="/blog/detail">
                                            <Image
                                                src={`/images/trv-blog/blog-sm/${blog.image}`}
                                                alt={blog.title}
                                                width={350}
                                                height={200}
                                            />
                                        </Link>
                                    </div>
                                    <div className="post-date">
                                        <span>{blog.date}</span>
                                        {blog.month}
                                    </div>
                                    <div className="trv-post-info">
                                        <div className="post-category">{blog.author}</div>
                                        <div className="trv-post-title">
                                            <h5 className="post-title">
                                                <Link href="/blog/detail">{blog.title}</Link>
                                            </h5>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Column 2 - Featured Blog */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div className="trv-blog-st1">
                                <div className="trv-post-media">
                                    <Link href="/blog/detail">
                                        <Image
                                            src="/images/trv-blog/blog-sm/pic4.jpg"
                                            alt="Wildlife Safari Guide"
                                            width={350}
                                            height={200}
                                        />
                                    </Link>
                                </div>
                                <div className="post-date">
                                    <span>05</span>
                                    Feb
                                </div>
                                <div className="trv-post-info">
                                    <div className="post-category">Wildlife Expert</div>
                                    <div className="trv-post-title">
                                        <h5 className="post-title">
                                            <Link href="/blog/detail">
                                                Complete Guide to Yala National Park Safari
                                            </Link>
                                        </h5>
                                    </div>
                                </div>
                            </div>

                            <div className="trv-blog-st2">
                                <div className="trv-post-media">
                                    <Link href="/blog/detail">
                                        <Image
                                            src="/images/trv-blog/blog-md/pic1.jpg"
                                            alt="Sigiriya Rock"
                                            width={350}
                                            height={300}
                                        />
                                    </Link>
                                </div>
                                <div className="post-date">
                                    <span>12</span>
                                    Feb
                                </div>
                                <div className="trv-post-info">
                                    <div className="post-category">Triply Team</div>
                                    <div className="trv-post-title">
                                        <h5 className="post-title">
                                            <Link href="/blog/detail">
                                                Climbing Sigiriya: Everything You Need to Know
                                            </Link>
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Column 3 - Large Blog */}
                        <div className="col-xl-4 col-lg-6 col-md-6">
                            <div className="trv-blog-st3">
                                <div className="trv-post-media">
                                    <Link href="/blog/detail">
                                        <Image
                                            src="/images/trv-blog/blog-lg/pic1.jpg"
                                            alt="Sri Lankan Beaches"
                                            width={350}
                                            height={500}
                                        />
                                    </Link>
                                </div>
                                <div className="post-date">
                                    <span>20</span>
                                    Jan
                                </div>
                                <div className="trv-post-info">
                                    <div className="post-category">Beach Expert</div>
                                    <div className="trv-post-title">
                                        <h3 className="post-title">
                                            <Link href="/blog/detail">
                                                Top 10 Beaches in Sri Lanka You Must Visit
                                            </Link>
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
