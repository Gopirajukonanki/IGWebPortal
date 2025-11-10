"use client";
import Footer from "@/app/components/footer"; //footer component imported
import Image from "next/image";
import Header_new from "@/app/components/header_new"; //header component imported
import { useEffect, useState } from "react";
import axios from "axios";

export default function Ourstory() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const [bannerImages, setBannerImages] = useState({
    desktop: "",
    mobile: "",
  });
  useEffect(() => {
    const fetchMeta = () => {
      let data = JSON.stringify({ type: "ourStory" });
      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${apiRoute}/metaDetail`,
        headers: { "Content-Type": "application/json" },
        data: data,
      };
      axios
        .request(config)
        .then((response) => {
          if (response?.data?.Data) {
            setBannerImages(() => ({
              desktop: response?.data?.Data?.desktopImage,
              mobile: response?.data?.Data?.mobileImage,
            }));
          }
        })
        .catch((error) => {});
    };

    fetchMeta();
  }, [apiRoute]);
  return (
    <>
      <div id="handler-first"></div>
      <div style={{
          position: "sticky",
          top: "0", // Adjust to where you want it to stick relative to the viewport
          zIndex: 1000, // Ensure it stays above other content
          backgroundColor: "#fff", // Optional: Set background to avoid transparency issues
        }}>
        {/* header */}
        <Header_new />
      </div>

      <section className="other-page-banner">
             <Image
               src={bannerImages?.desktop}
               className="for-desktop"
               alt="green india challenge"
               fill
             />
             <Image
               src={bannerImages?.mobile}
               className="for-mobile"
               alt="green india challenge"
               fill
             />
           </section>

      <section className="green-india-sec2">
        <div className="container">
          <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
            <div className="row">
              <div className="col-md-12 col-lg-12">
                <div className="">
                  <h1 className="sec-head">Our Story</h1>
                </div>
              </div>
              <div className=" col-lg-1"></div>
              <div className="col-md-12 col-lg-12">
                <div className="home-sec2-txt green-challenge-sec_2 hara-padding">
                  <p>
                    &#34;Ignited minds are the most powerful resource on earth,
                    and the one billion minds of our nation are indeed a great
                    power waiting to be tapped.&#34; – Dr A.P.J. Abdul Kalam,
                    Ignited Minds
                  </p>
                  <p>
                    Inspired by these profound words, Igniting Minds was founded
                    with a purpose: to ignite a consciousness of social
                    responsibility within the young minds of India. We firmly
                    believe that age is not a barrier, but rather an open and
                    conscious mindset that acknowledges and embraces one&#39;s
                    responsibility towards society.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-green3" id="home-green3">
        <div className="container">
          <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
            <div className="row">
              <div className="col-md-4 col-md-push-8">
                <div className="home-sec2-img">
                  <Image
                    src="/images/about-1.png"
                    alt="Organization & Mission"
                    fill
                  />
                </div>
              </div>

              <div className="col-md-8 col-md-pull-4">
                <div className="home-sec2-txt home-green-coverage">
                  <h2 className="sec-head">Our Mission</h2>
                  <p>
                    <b>Igniting Social Consciousness:</b> We aim to awaken the
                    social consciousness within the youth, encouraging them to
                    recognize and address the challenges faced by our society.
                  </p>
                  <p>
                    <b>Enhancing Leadership Skills:</b> We provide young minds
                    with opportunities to enhance their leadership skills,
                    empowering them to become effective change-makers in their
                    communities.
                  </p>
                  <p>
                    <b>Providing a Platform for Ideas:</b> We offer a platform
                    for young individuals to showcase their ideas, nurturing
                    their development and fostering collaboration to make a
                    tangible difference.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-green3" id="home-green3">
        <div className="container">
          <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
            <div className="row">
              <div className="col-md-4">
                <div className="home-sec2-img">
                  <Image
                    src="/images/our-journey2.png"
                    alt="The Green India Challenge"
                    fill
                  />
                </div>
              </div>
              <div className="col-md-8">
                <div className="home-sec2-txt home-green-coverage">
                  {/* <h5>Nature is sending us warning signals.</h5> */}
                  <h2 className="sec-head">Our Journey</h2>
                  {/* <h4>India&#39;s total forest coverage: 21.71%</h4> */}
                  <p>
                    Starting in 2011 in Hyderabad, our mission to &#34;SAVE
                    WATER and BALANCE THE ECOSYSTEM&#34; quickly evolved into
                    the global WALK-FOR-WATER campaign, officially launched on
                    World Water Day, March 22, 2012. This initiative has
                    resonated worldwide, aiming to raise awareness and inspire
                    action towards water conservation. Further expanding our
                    environmental efforts, we introduced the &#34;Hara Hai Toh
                    Bhara Hai - Green India Challenge&#34; on July 27, 2018, in
                    honor of Dr. Kalam. This challenge has successfully
                    integrated tree planting into India&#39;s collective
                    consciousness, promoting a sustainable lifestyle and
                    environmental stewardship.
                  </p>
                  <p>
                    Our initiatives have garnered extensive participation,
                    driving forward the vision of a greener, healthier India. We
                    are dedicated to ensuring a sustainable future, making
                    strides towards environmental balance and a brighter
                    tomorrow for subsequent generations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="home-green4" id="home-green4">
<div className="container">
  <div className="home-sec2-box">
    <div className="row">
        <div className="col-md-8 col-lg-8">
            <div className="home-sec2-txt home-green-coverage">
                <h5 > Earths Forest cover is rapidly depleting</h5>
                <h2 className='sec-head'>Are we Ready?</h2>
                <ul>
			  <li>The forest cover is depleting fast!</li>
			  <li>10,000 years back 45% of the earth (60,000 lakh hectares) was covered with trees!</li>
			  <li>Today it has come down to just 31% (40,000 lakh hectares)</li>
			  <li>We are cutting 200 sq.kms of forest every day!</li>
			  <li>For last 10 years alone, we have been losing 5.2 million hectares of forests per year!</li>
			  <li>Let&#39;s stop this mass killing of life on earth. Let’s restore the green cover of our planet!</li>
			  </ul>
            </div>
        </div>
        <div className="col-md-4 col-lg-4">
            <div className="home-sec2-img">
                <Image src="/images/are-we-ready.png" alt="The Roadmap Ahead" fill />
            </div>
        </div>
    </div>
   </div>
  </div>
</section>


<section className="home-green4" id="">
<div className="container">
  <div className="home-sec2-box" style={{backgroundColor:'#fff'}}>
    <div className="row">
    <div className="col-md-4 col-lg-4">
            <div className="home-sec2-img">
                <Image src="/images/need-to-plant-trees.png" alt=">A Path to a Greener World" fill />
            </div>
        </div>
        <div className="col-md-8 col-lg-8">
            <div className="home-sec2-txt home-green-coverage">
               <h5>Why do we</h5>
                <h2 className='sec-head'>Need to plant trees?</h2>
                <ul >
				<li>A study has revealed that a person on an average consumes 284.7 kgs of oxygen per year.</li>
				<li>On an average, a tree produces 100 kgs of oxygen per year.</li>
				<li>It means that on an average a person consumes oxygen produced by three trees in a year.</li>
				</ul>
            </div>
        </div>
        
    </div>
   </div>
  </div>
</section> */}

      <section className="home-sec1 green-india-sec2">
        <div className="container">
          <div className="home-sec2-box" style={{ backgroundColor: "#fff" }}>
            <div className="row">
              <div className="home-sec3-banner" style={{ paddingTop: "0" }}>
                {/* <Image src="/images/about-6.png" className="for-desktop  object-cover for-ipad-heavy for-ipad-light" alt="Green india desktop" fill={true}/> 
		 <Image src="/images/about-6-mobile.png" className="for-mobile object-cover"  alt="green india mobile" fill={true}/>  */}
                <div className="col-md-12 col-lg-12">
                  <div className="home-green-text">
                    <h3 className="sec-head">Roadmap Ahead</h3>
                  </div>
                </div>
                <div className="col-md-12 col-lg-12">
                  <div className="home-green-text">
                    <p
                      style={{
                        lineClamp: "4",
                        overflow: "hidden",
                        display: "-webkit-box",
                      }}
                    >
                      The Igniting Minds believes in a dedicated effort to
                      combat the damage caused by deforestation and make India a
                      greener, more sustainable nation. By planting trees and
                      nurturing them, caring for environment we pay tribute to
                      Bharat Ratna Dr A.P.J. Abdul Kalam and offer a gift to
                      future generations. Collective actions have the power to
                      reverse environmental damage and pave the way for a
                      healthier, greener planet. Individuals, organizations, and
                      nations are invited to join hands in this noble mission.
                      Together, we can create a global movement for a greener
                      and more sustainable world. Let&#39;s work together to
                      make the vision of a Green India and a Green World a
                      reality. Jai Hind, Vande Mataram!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="volunteer-sec2">
        <div className="container">
          {/* <div className='row'>
            <div className='col-md-12'>
                <div className='sec-head'>Our Vision</div>
            </div>
        </div> */}
          <div className="row">
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="0"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/our-vision-sustainable.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  {" "}
                  Sustainable <br style={{ display: "block" }} />
                  Food
                </div>
              </div>
            </div>
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="500"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/pur-vision-no-plastic.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  {" "}
                  No to <br style={{ display: "block" }} />
                  Plastic
                </div>
              </div>
            </div>
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="1000"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/our-vision-save-water.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Save <br className="" style={{ display: "block" }} />
                  Water
                </div>
                {/* <div className='volunteer-sec-boxtxt'>You have the option to make direct donations towards our cause, which will support tree plantation and related activities. If you&#39;re unable to volunteer in person, this is an excellent alternative to contribute.</div> */}
              </div>
            </div>
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="1500"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/our-vision-save-energy.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Save <br style={{ display: "block" }} /> Energy
                </div>
              </div>
            </div>
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="2000"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/our-vision-reduce-waste.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Reduce <br style={{ display: "block" }} />
                  Waste
                </div>
              </div>
            </div>
            <div className="col-md-2 col-xs-6">
              <div
                className="volunteer-sec2-box hover-lift animate-fade-in"
                data-aos="fade-right"
                data-aos-easing="ease-in-sine"
                data-aos-duration="500"
                data-aos-offset="100"
                data-aos-delay="2500"
              >
                <div className="volunteer-sec-boximg">
                  <Image
                    src="/images/our-vision-lifestyle.png"
                    alt="icon"
                    fill
                  />
                </div>
                <div className="volunteer-sec-boxhead">
                  Healthy <br style={{ display: "block" }} />
                  Lifestyles
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}

      <Footer />
    </>
  );
}
