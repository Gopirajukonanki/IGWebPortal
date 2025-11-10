'use client' 

import Footer from '@/app/components/footer' //footer
import Image from 'next/image' 
import Header_new from '@/app/components/header_new' //header

export default function Shippingpolicy(){ 
 
 return (
  
   <>
     
       
<div id="handler-first"></div>

<div className='header-wrap'> 
  {/* header */}
   <Header_new /> 
    </div>

<section className='other-page-banner'>
<Image src="/images/policies-banner.png" className='for-desktop' alt="Privacy policy" fill/>
<Image src="/images/policies-banner.png" className='for-mobile' alt="Privacy policy" fill/>
</section>

<section className='other-page-cover'>
  <div className='container'>
    <div className='row'>
      <div className='col-md-12'>
         <div className="other-page-head"><h1 className='sec-head'>Shipping Policy for Igniting Minds Organization</h1></div>
         <div className='other-page-box'>
         <h2>Shipping Policy Overview</h2>
         <p>At Igniting Minds Organization (IMO), our mission is to ignite social responsibility and environmental consciousness by planting trees and supporting various ecological initiatives. This policy outlines our approach to the purchase and donation of trees, as well as the services we offer.</p>
          <h2>Tree Purchasing</h2>
          <p><b>Digital Purchase: </b>Users can purchase trees through our online platform. The trees purchased are planted on behalf of the buyer in various locations as part of our environmental initiatives.</p>
          <p><b>Certificate of Purchase: </b>Upon purchasing a tree, buyers will receive a digital certificate acknowledging their contribution to our tree-planting efforts. This certificate will be sent via email.</p>

          <h2>No Physical Shipments</h2>
          <p><b>Tree Planting Initiatives: </b>All trees purchased through our platform are planted in designated locations by our team and volunteers. We do not ship physical trees to buyers.</p>
          <p><b>Donation Acknowledgment: </b>Contributions towards tree planting are managed entirely by IMO, ensuring the trees are planted and maintained effectively.</p>

          <h2>Confirmation Process</h2>
          <p><b>Confirmation Email: </b>  After purchasing a tree or making a donation, you will receive a confirmation email. This email serves as a receipt and includes details of your contribution.</p>
          <p><b>Impact Reports: </b>Periodically, IMO will provide updates and reports on the impact of your purchases and donations, including information about tree planting locations, the number of trees planted, and other relevant details.</p>

          <h2>Transparency and Accountability</h2>
          <p><b>Use of Funds: </b>We ensure that all purchases and donations are used effectively and transparently for our environmental initiatives, including tree planting, water conservation, and youth engagement programs.</p>
          <p><b>Regular Updates: </b>Buyers and donors will receive regular updates on our projects and the impact of their contributions through newsletters and emails.</p>

          <h2>Contact Information</h2>
          <p><b>Inquiries and Support: </b>If you have any questions or need further information about your purchase or donation, please contact us at:</p>
          <p>  - Email: eic@ignitingminds.in</p>
          <p>  - Phone: +91-9000365000</p>
          <p>- Address: House No. 6-104, Old Malhar Sahara Stats, Mansoorabad, LB Nagar, Hyderabad, Telangana, Pin-500068, India.</p>
         

          <h2>Volunteering Opportunities</h2>
          <p><b>Get Involved: </b> We encourage our supporters to get involved in our tree planting events and other initiatives. Information on how to participate can be found on our website or by contacting us directly.</p>
           

          <h2>Environmental Impact</h2>
          <p><b>Tree Planting Projects: </b> Each purchase contributes to our ongoing tree planting projects aimed at increasing green cover, combating climate change, and enhancing biodiversity.</p>
          <p><b>Sustainability: </b> We ensure that every tree planted is cared for and maintained for at least three years to ensure its survival and growth.</p>
         
         <p>We deeply appreciate your support and commitment to our cause. Together, we can make a significant impact on the environment and inspire the next generation to take action for a sustainable future.</p>

<p>This policy is subject to change. Please review this policy periodically for any updates.</p>
<p><i>Effective Date: [01st Jan 2024]</i></p>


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
