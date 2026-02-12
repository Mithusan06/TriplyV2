"use client";

import Image from "next/image";

export default function SearchBar() {
    return (
        <div className="trv-search-st1-wrap">
            <div className="trv-search-st1">
                <div className="trv-search-st1-bg">
                    <form>
                        <div className="trv-search-st1-column-wrap">
                            <div className="trv-search-st1-column">
                                <div className="form-group">
                                    <label>
                                        <i>
                                            <Image
                                                src="/images/search-icon/icon1.png"
                                                alt="Location"
                                                width={20}
                                                height={20}
                                            />
                                        </i>
                                        Destination
                                    </label>
                                    <select
                                        className="form-select form-control"
                                        aria-label="Select destination"
                                        defaultValue=""
                                    >
                                        <option value="">Select Destination</option>
                                        <option value="sigiriya">Sigiriya</option>
                                        <option value="kandy">Kandy</option>
                                        <option value="galle">Galle</option>
                                        <option value="ella">Ella</option>
                                        <option value="mirissa">Mirissa</option>
                                        <option value="yala">Yala National Park</option>
                                        <option value="nuwara-eliya">Nuwara Eliya</option>
                                        <option value="trincomalee">Trincomalee</option>
                                    </select>
                                </div>
                            </div>
                            <div className="trv-search-st1-column">
                                <div className="form-group">
                                    <label>
                                        <i>
                                            <Image
                                                src="/images/search-icon/icon2.png"
                                                alt="Tour Type"
                                                width={20}
                                                height={20}
                                            />
                                        </i>
                                        Tour Type
                                    </label>
                                    <select
                                        className="form-select form-control"
                                        aria-label="Select tour type"
                                        defaultValue=""
                                    >
                                        <option value="">Select Tour Type</option>
                                        <option value="cultural">Cultural Tours</option>
                                        <option value="wildlife">Wildlife Safari</option>
                                        <option value="beach">Beach Holidays</option>
                                        <option value="adventure">Adventure Tours</option>
                                        <option value="honeymoon">Honeymoon Packages</option>
                                        <option value="ayurveda">Ayurveda & Wellness</option>
                                    </select>
                                </div>
                            </div>
                            <div className="trv-search-st1-column">
                                <div className="form-group form-group-2column-wrap twm-input-with-icon">
                                    <label>
                                        <i>
                                            <Image
                                                src="/images/search-icon/icon3.png"
                                                alt="Date"
                                                width={20}
                                                height={20}
                                            />
                                        </i>
                                        Travel Date
                                    </label>
                                    <div className="input-group">
                                        <div className="input-group date datepicker">
                                            <input className="form-control" placeholder="Select Date" />
                                            <span className="input-group-append input-group-addon">
                                                <span className="input-group-text">
                                                    <i className="fa fa-solid fa-calendar-days"></i>
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="trv-search-st1-column">
                                <div className="form-group form-group-2column-wrap twm-input-with-icon">
                                    <label>
                                        <i>
                                            <Image
                                                src="/images/search-icon/icon4.png"
                                                alt="Guests"
                                                width={20}
                                                height={20}
                                            />
                                        </i>
                                        Travelers
                                    </label>
                                    <div className="quantity btn-quantity2">
                                        <input
                                            id="demo_vertical2"
                                            type="text"
                                            defaultValue="2"
                                            name="demo_vertical2"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="trv-search-st1-column-last">
                                <div className="trv-search-st1-search-btn">
                                    <button type="button" className="srch-btn">
                                        <i className="bi bi-search"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
