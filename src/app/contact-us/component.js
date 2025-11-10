"use client";

import Footer from "@/app/components/footer"; //footer component imported
import Header_new from "@/app/components/header_new"; //header component imported
import Contactform from "@/app/components/contactForm"; //contact form component imported
import Link from "next/link";

export default function Contactus() {
  //   const apiRoute = process.env.API_ROUTE

  return (
    <>
      <div className="header-wrap">
        {/* header component */}
        <Header_new />
      </div>

      <section
        className="contact-wrapper"
        style={{ backgroundImage: "url(/images/contact-banner.png)" }}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="contact-banner"></div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-"></div>
            <div className="col-md-5">
              <div className="contact-form-wrapper">
                <div className="sec-head">Get a Callback</div>
                <h2>Contact Information</h2>
                <p>
                  Are you looking for information about Igniting Minds? Please
                  fill our this form to get in touch with us!
                </p>
                {/* contact form component */}
                <Contactform />
              </div>
            </div>
            <div className="col-md-6">
              {/* <div className='contact-form-data'>
                      <li><i className='fa fa-map'></i><span></span></li>
                      <li><i class="fa fa-map-marker"></i><span></span></li>
                      <li><i className='fa fa-envelope'></i><span></span></li>
                    </div> */}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="other-page-head">
                <h1 className="sec-head">Contact Us</h1>
              </div>
              <div className="other-page-box" style={{ marginBottom: "10%" }}>
                <h2>Contact us</h2>
                <ul>
                  <li>
                    <span style={{ fontWeight: 600 }}>General Inquiries:</span>
                    For general inquiries or information about lgniting Minds
                    and our initiatives, please contact us at{" "}
                    <Link href="mailto:eic@ignitingminds.in" style={{color:"blue"}}>
                      eic@ignitingminds.in
                    </Link>
                  </li>
                  <li>
                    <span style={{ fontWeight: 600 }}>
                      Supportand Assistance:
                    </span>{" "}
                    If you require support or assistance regarding your account,
                    donations, or any technical issues, our dedicated support
                    team is here to help. Reach out to us at{" "}
                    <Link href="mailto:eic@ignitingminds.in" style={{color:"blue"}}>
                      eic@ignitingminds.in
                    </Link>{" "}
                    or call us at: <Link href="tel:9000365000" style={{color:"blue"}}>
                    9000365000
                    </Link>  
                  </li>
                  <li>
                    <span style={{ fontWeight: 600 }}>
                      Collaboration and Partnerships:
                    </span>{" "}
                    lgniting Minds welcomes collaborations with like-minded
                    organizations, businesses, and individuals. Drop a mail for
                    any partnership inquiries.
                  </li>
                  <li>
                    <span style={{ fontWeight: 600 }}>Media and Press:</span>{" "}
                    Members of the media seeking information or interviews can
                    contact our team at given mail or contact number.
                  </li>
                  <li>
                    <span style={{ fontWeight: 600 }}>Visit Us:</span> If you
                    wish to visit our office or meet with our team, please
                    schedule an appointment in advance by contacting us through
                    the provided email or phone number.
                  </li>
                  <li>
                    {" "}
                    <span style={{ fontWeight: 600 }}>Feedback:</span> We value
                    your feedback and suggestions. Share your thoughts on how we
                    can enhance our initiatives and better serve our community.
                    Email us at:{" "}
                    <Link href="mailto:eic@ignitingminds.in" style={{color:"blue"}}>
                      eic@ignitingminds.in
                    </Link>
                  </li>
                  <li>
                    <span style={{ fontWeight: 600 }}>Address:</span> House No.
                    6-104, Old Malhar Sahara Stats, Mansoorabad, LB Nagar
                    Hyderabad Telangana 500068 India
                  </li>
                  <p style={{ fontWeight: "600" }}>
                    We appreciate your interest and commitment to Igniting
                    Minds. Together, let&#39;s continue to ignite positive
                    change for a greener and sustainable future.
                  </p>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer component */}
      <Footer />
    </>
  );
}
