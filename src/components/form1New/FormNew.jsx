"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./formNew.scss";

const EMBED_SRC = "https://embed.typeform.com/next/embed.js";

const Form1 = () => {
  const formRef = useRef(null);

  // Load Typeform only when the visitor is getting close to the form.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (window.tf?.load) {
          window.tf.load();
          return;
        }
        const script = document.createElement("script");
        script.src = EMBED_SRC;
        script.async = true;
        document.body.appendChild(script);
      },
      { rootMargin: "150% 0px" }
    );
    observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="form">
      <div className="FormInnerTextHeader">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 2 } }}
            viewport={{ once: true }}
            className="form_header"
          >
            Mission & Vision
          </motion.h2>
          <div className="HeaderTextMission">
            <p>At Ratnashri Aluminium, our mission is simple: to engineer aluminium solutions that combine quality, innovation, and sustainability. We want to push the boundaries of what’s possible in extrusion and make partners of our clients.</p>
          </div>
          <div className="HeaderTextInnerText">
            <p>We envision being a leader not just in capacity, but in trust, precision, and eco-friendly manufacturing. Timely delivery, unmatched quality, and service with transparency — that’s our promise.</p>
          </div>
        </div>
        <div ref={formRef}>
          <div data-tf-live="01K6WRQ05Y6T4YPW43E6FJH7ZD"></div>
        </div>
      </div>
    </div>
  );
};

export default Form1;
