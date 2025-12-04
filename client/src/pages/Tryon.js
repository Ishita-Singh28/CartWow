import React, { useEffect } from 'react';
import Layout from "./../components/Layout/Layout";

const Tryon = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = 'https://gradio.s3-us-west-2.amazonaws.com/4.16.0/gradio.js';
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <Layout title={"Try On"}>
      <div>
        <gradio-app src="https://levihsu-ootdiffusion.hf.space"></gradio-app>
      </div>
    </Layout>
  );
};

export default Tryon;
