import React from "react";
import Layout from "./../components/Layout/Layout";

const Policy = () => {
  return (
    <Layout title={"Privacy Policy"}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/policy.png"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p>We take the security of your data seriously and employ industry-standard measures to protect it. Our website is secured with SSL encryption to ensure that your personal information is transmitted securely. We use firewalls, malware scanning, and regular security audits to safeguard against unauthorized access and data breaches.</p>
          <p>Our Terms of Service govern the use of our website and services. By accessing or using our website, you agree to abide by these terms and conditions. You may not use our website for any unlawful or unauthorized purpose, and you are responsible for maintaining the confidentiality of your account credentials. We reserve the right to terminate or suspend your account if you violate these terms.</p>
          <p>We accept payments via credit card, PayPal, and Apple Pay. All transactions are processed securely through our payment gateway, which encrypts your payment information to ensure your data remains protected. Payment is required at the time of purchase, and orders will not be shipped until payment is received in full.</p>
          
          
        </div>
      </div>
    </Layout>
  );
};

export default Policy;
