import React from "react";
import Layout from "./../components/Layout/Layout";

const About = () => {
  return (
    <Layout title={"About us - Ecommer app"}>
      <div className="row contactus ">
        <div className="col-md-6 ">
          <img
            src="/images/about.jpeg"
            alt="contactus"
            style={{ width: "100%" }}
          />
        </div>
        <div className="col-md-4">
          <p className="text-justify mt-2">
          A CartWoW website is a platform that allows businesses and individuals to sell/buy products or services online.
 It provides a virtual marketplace where buyers and sellers can browse through product listings, make purchases, and complete transactions electronically.
With its user-friendly interface and expansive reach, it has become a popular platform for buying and selling goods by making comparisons in various categories, including electronics, vehicles, real estate, fashion, medicines, travel services and more. 
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
