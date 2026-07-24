import React, { useState } from "react";
import "./SearchBar.css";

export default function SearchBar() {

    const [search,setSearch]=useState("");

    const [sortBy,setSortBy]=useState("Popular");

    const [show,setShow]=useState(9);

    return(

        <div className="searchbar-container">

            <div className="search-box">

                <input
                type="text"
                placeholder="Search Products..."
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                />

                <span className="search-icon">
                    🔍
                </span>

            </div>

            <div className="search-options">

                <label>Sort By :</label>

                <select
                value={sortBy}
                onChange={(e)=>setSortBy(e.target.value)}
                >

                    <option>Popular</option>

                    <option>Newest</option>

                    <option>Price : Low to High</option>

                    <option>Price : High to Low</option>

                </select>

                <label>Show :</label>

                <select
                value={show}
                onChange={(e)=>setShow(e.target.value)}
                >

                    <option>9 per page</option>

                    <option>12 per page</option>

                    <option>18 per page</option>

                </select>

            </div>

        </div>

    )

}