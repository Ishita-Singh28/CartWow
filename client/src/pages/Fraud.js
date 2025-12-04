import React, { useEffect } from "react";
import Layout from "./../components/Layout/Layout";

const Fraud = () => {
  useEffect(() => {
    const openURL = () => {
      window.open("http://127.0.0.1:5000", "_blank");
    };
    openURL(); // Automatically open the URL when component mounts
  }, []); // Empty dependency array to run the effect only once when component mounts

  return (
    <Layout title="Fraud Detection Checker">
      {/* You can optionally render additional content here */}
    </Layout>
  );
};

export default Fraud;
