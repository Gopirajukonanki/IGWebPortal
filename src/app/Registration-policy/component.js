'use client'
import Footer from '@/app/components/footer' //footer
import Image from 'next/image'
import Header_new from '@/app/components/header_new' //header

export default function Registrationpolicy() {



  return (
    <>

      <div id="handler-first"></div>

      <div className='header-wrap'>
        {/* header */}
        <Header_new />
      </div>

      <section className='other-page-banner'>
        <Image src="/images/policies-banner.png" className='for-desktop' alt="Registration policy" fill />
        <Image src="/images/policies-banner.png" className='for-mobile' alt="Registration policy" fill />
      </section>

      <section className='other-page-cover'>
        <div className='container'>
          <div className='row'>
            <div className='col-md-12'>
              <div className="other-page-head"><h1 className='sec-head'>Online Registration</h1></div>
              <div className='other-page-box'>
                <h2>Registration Overview</h2>
                <p>Welcome to Igniting Minds! We are excited to have you join our community dedicated to making a positive impact on the environment. By registering online, you gain access to various features and opportunities to contribute towards a greener and healthier planet.</p>
                <h2>Account Creation</h2>
                <p>You can &#34;Register&#34; or &#34;Sign-up&#34; with Igniting Minds by registering on our Platform. Submit required date including and not limited to, your name, email address, and contact number. The data furbished can be used according to &#34;Privacy Policy&#34; of Igniting Minds, refer to https://www.ignitingminds.org/Privacypolicy</p>

                <h2>Account Verification</h2>
                <p>Once you&#39;ve submitted your information, you will receive an OTP verification email at the provided email address or an OTP SMS on your registered mobile number. Input the provided OTP to activate your account.</p>


                <h2>Profile Setup</h2>
                <p>
                  Complete your profile by adding relevant information such as your location, interests, and any additional details you&#39;d like to share. - Upload a profile picture to personalize your Igniting Minds experience. For the usage conditions refer to terms & conditions of the Platform at https://www.ignitingminds.org/Terms-conditions</p>

                <h2>Platform Features</h2>
                <p>Navigate through the platform to explore features like tree purchasing, social media engagement, and participation in eco-activities. - Connect with like-minded individuals, share your eco-friendly initiatives, and contribute to the community.
                </p>
                <h2>Walk for Green Challenge</h2>
                <p>Join our &#34;Walk for Green&#34; initiative by participating in the daily step challenge. - Track your steps, earn coins, and contribute to afforestation projects.</p>


                <h2>Educational Resources</h2>
                <p>Access exclusive educational content, blogs, and updates on environmental issues and solutions. - Stay informed about the impact of your contributions.</p>
                <h2>Support and Assistance</h2>
                <p>If you have any questions or encounter issues during the registration process, feel free to reach out to our support team at eic@ignitingminds.in or call us at tel:+91-9000365000.</p>

                <h2>Stay Connected</h2>
                <p>Follow us on social media for the latest updates and community engagement. Ignite your journey towards a sustainable future by registering with Igniting Minds today. Your steps matter, and your contributions make a difference!</p>

                <p>Last updated on: 01 January 2024.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* footer */}
      <Footer />
    </>
  )
}
