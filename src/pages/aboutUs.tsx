import { MYACCOUNT } from ".././core/routes";
import { useRouter } from "next/router";
import Header from ".././component/subsHeader";

export default function AboutUs() {
  const router = useRouter();
  const handleBackClick = () => {
    //back navigation for myaccount page
    router.push(MYACCOUNT);
  };

  return (
    <>
    
      <Header title=" Contact-us" onBackClick={handleBackClick} />
      <div style={{padding:"0px 10px"}}>
      <h3 style={{ fontWeight:"700"}}>Welcome to Shopygram,</h3>
      <p>
        a dynamic and innovative platform that brings together sellers, buyers,
        and influencers in the social ecommerce influencer market. Our mission
        is to revolutionize the way people buy and sell products online, making
        it a seamless and secure experience for everyone involved.
      </p>
      <h3 style={{ fontWeight:"700"}}>Leave a Mark</h3>
      <img
        src="https://nonprod-shopy-assets.s3.ap-south-1.amazonaws.com/logo/shopygramabout3.jpg"
        style={{ width: "100%", height: "250px" }}
      />
      <p>
        At <i>Shopygram,</i> we are driven by our passion for innovation and
        excellence. We are a team of dedicated professionals who are committed
        to providing our users with the best possible experience. We believe in
        continuous improvement and are always striving to make our platform
        better.
      </p>
      <br />
      <h3 style={{ fontWeight:"700"}}>Work With The Best</h3>
      <img
        src="https://nonprod-shopy-assets.s3.ap-south-1.amazonaws.com/logo/shopygramAbout2.jpg"
        style={{ width: "100%", height: "250px" }}
      />
      <p>
        {" "}
        Our platform is backed by <i>Red Lifestyle Pvt Ltd</i>, an established
        company with over 20 years of experience in the industry. Our parent
        company's extensive experience and expertise have been instrumental in
        creating a platform that caters to the needs of sellers, buyers, and
        influencers. Our platform offers a range of features that make it easy
        for sellers to open their shops, promote their products, and manage
        transactions with minimal formalities. We also provide customer fraud
        protection, ensuring safe payments and easy returns for buyers. For
        influencers, we offer the opportunity to create their own shop and add
        promoted products, receiving commission on every sale from their shop.
      </p>{" "}
      <br />
      <h3 style={{ fontWeight:"700"}}>We Care</h3>
      <img
        src="https://nonprod-shopy-assets.s3.ap-south-1.amazonaws.com/logo/shopygramAbout1.jpg"
        style={{ width: "100%", height: "250px" }}
      />
      <p>
        {" "}
        we understand the importance of quick and fast fashion. We offer a range
        of products that are in sync with the latest trends and cater to the
        needs of our customers. We pride ourselves on providing a platform that
        is easy to use, safe, and secure. We believe that our platform is set to
        revolutionize the social ecommerce influencer space. We are committed to
        providing our users with the best possible experience and are always
        looking for ways to improve.
      </p>
     </div>
    </>
  );
}
