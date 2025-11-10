"use client";

import { useState, useEffect } from "react";
import React from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import Link from "next/link";
import axios from "axios";
const OwlCarousel = dynamic(() => import("react-owl-carousel"), {
  //importin dynamic owl-carousel
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default function EcoWarrior() {
  const [leaderlist, setLeaderlist] = useState([]); //variable for all peripheral list
  const [loading, setLoading] = useState(true);
  const [jQueryLoaded, setJQueryLoaded] = useState(false);
  const apiRoute2 = process.env.API_ROUTE; //api base url
  const userId = process.env.BROWSER_ID; //user id

  useEffect(() => {
    // Check if jQuery is loaded
    const checkJQuery = () => {
      if (typeof window !== 'undefined' && window.jQuery && window.jQuery.fn) {
        setJQueryLoaded(true);
      } else {
        setTimeout(checkJQuery, 100);
      }
    };
    checkJQuery();
  }, []);

  useEffect(() => {
    if (!jQueryLoaded) return;
    
    //fetching all peripheral list data
    let data = JSON.stringify({ userId: userId });
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${apiRoute2}/peripherallist`,
      headers: { "Content-Type": "application/json" },
      data: data,
    };

    axios
      .request(config)
      .then(function (response) {
        setLeaderlist(response.data.Data);
      })
      .then(setLoading(false))
      .catch((error) => {
        console.log(error);
      });
  }, [apiRoute2, userId, jQueryLoaded]);

  //owl-carousel slider options
  console.log("ll",leaderlist)
  const options = {
    loop: true,
    //slideTransition: 'linear',
    autoplayTimeout: 3000,
    margin: 0,
    dots: false,
    autoplay: true,
    nav: true,
    responsive: {
      0: { items: 1, margin: 20, nav: true },
      600: { items: 3, margin: 20, nav: true },
      1000: { items: 5, margin: 70, nav: true },
    },
  };
  return (
    <>
      {!jQueryLoaded ? (
        <div>Loading carousel...</div>
      ) : leaderlist?.length > 0 ? (
        <OwlCarousel className="slider-items owl-carousel" {...options}>
          {leaderlist?.map((item, i) => {
            return (
              <li className="item" key={item.perId}>
                <Link
                  href={`${item.link}`}
                  style={{ color: "#fff" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="home-sec8-box-cover">
                    <Image src={item.image} fill={true} alt="Pooja_Hegde" />
                  </div>
                </Link>
              </li>
            );
          })}
        </OwlCarousel>
      ) : (
        ""
      )}
    </>
  );
}
