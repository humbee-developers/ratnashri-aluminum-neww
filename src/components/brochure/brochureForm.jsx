import "./brochureForm.scss";
import styled from "styled-components";
import { motion } from "framer-motion";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { BROCHURE_URL, saveBrochureRequest, warmUpSpamCheck } from "@/lib/brochure";

function BrochureForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    const result = await saveBrochureRequest({ name: name.trim(), email: email.trim() });
    setLoading(false);

    if (result === "invalid") {
      toast.error("Please check your name and email address.");
      return;
    }

    // Visitors get the brochure even if saving their details failed.
    const link = document.createElement("a");
    link.href = BROCHURE_URL;
    link.download = "Ratnashri-Brochure.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDone(true);

    if (result === "saved") {
      toast.success("Thank you! Your brochure is downloading.");
      setName("");
      setEmail("");
    } else {
      toast("Your brochure is downloading, but we could not save your details. Please email sales@ratnashri.co.in to hear from us.", { duration: 8000 });
    }
  };

  return (
    <div className="BrochureMain">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="BrochureInner">
        <div className="BrochureInnerContent">
          <motion.h2
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 2 } }}
            viewport={{ once: true }}
          >
            Download Brochure
          </motion.h2>
        </div>

        <form className="BrochureInput" onSubmit={handleSubmit} onFocus={warmUpSpamCheck}>
          <StyledWrapper>
            <div className="coolinput">
              <label className="text" htmlFor="brochure-name">Name*</label>
              <input
                className="input"
                id="brochure-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={400}
                pattern=".*\S.*"
                title="Please enter your name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </StyledWrapper>

          <StyledWrapper>
            <div className="coolinput">
              <label className="text" htmlFor="brochure-email">Email*</label>
              <input
                className="input"
                id="brochure-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={400}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </StyledWrapper>

          <div>
            <button className="button" type="submit" disabled={loading}>
              <span className="button-content">
                {loading ? "Please wait..." : "Download"}
              </span>
            </button>
          </div>
        </form>

        {done && (
          <p className="BrochureFallback">
            Download did not start? <a href={BROCHURE_URL} target="_blank" rel="noopener">Open the brochure</a>
          </p>
        )}
      </div>
    </div>
  );
}

const StyledWrapper = styled.div`
  .coolinput {
    display: flex;
    flex-direction: column;
    width: fit-content;
    position: static;
    max-width: 340px;
    margin-bottom: 15px;
  }

  .coolinput label.text {
    font-size: 0.75rem;
    color: #000000;
    font-weight: 700;
    margin: 0 0 5px 7px;
    padding: 0 3px;
    width: fit-content;
  }

  .coolinput input.input {
    padding: 11px 25px 11px 10px;
    font-size: 15px;
    border: 1px #619dea38 solid;
    border-radius: 5px;
    background: #619dea17;
  }

  .coolinput input.input:focus {
    outline: none;
  }
`;

export default BrochureForm;
