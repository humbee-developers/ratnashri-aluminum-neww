"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createFrameLoader } from "@/lib/frameLoader";
import styles from "@/components/factory/factory.module.css";
gsap.registerPlugin(ScrollTrigger);

const AirpodsAnimation = ({ loadImage }) => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const contextRef = useRef(null);
  const airpodsRef = useRef({ frame: 0 });

  // const [imgLoad, setImgLoad] = useState(true);
  // console.log(loadImage(imgLoad));

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const text = textRef.current;
    const context = canvas.getContext("2d");
    contextRef.current = context;

    // const setCanvasSize = () => {
    //   const windowWidth = window.innerWidth;
    //   const windowHeight = window.innerHeight;

    //   if (windowWidth >= 1700) {
    //     canvas.width = 2000; // Width remains constant for desktop screens
    //     canvas.height = windowHeight * 1; // Adjust the height for desktop screens
    //   } else if (windowWidth >= 1600) {
    //     canvas.width = 1600; // Width remains constant for tablet screens
    //     canvas.height = windowHeight * 1; // Adjust the height for tablet screens
    //   } else if (windowWidth >= 1599) {
    //     canvas.width = 1600; // Width remains constant for tablet screens
    //     canvas.height = windowHeight * 1; // Adjust the height for tablet screens
    //   } else if (windowWidth >= 1200) {
    //     canvas.width = 1600; // Width remains constant for tablet screens
    //     canvas.height = windowHeight * 1; // Adjust the height for tablet screens
    //   } else if (windowWidth >= 1024) {
    //     canvas.width = 1200; // Adjust the width for screen width 1024
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 1024
    //   } else if (windowWidth >= 768) {
    //     canvas.width = 1200; // Adjust the width for screen width 425
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 425
    //   } else if (windowWidth >= 430) {
    //     canvas.width = 900; // Adjust the width for screen width 425
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 425
    //   } else if (windowWidth >= 425) {
    //     canvas.width = 900; // Adjust the width for screen width 425
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 425
    //   } else if (windowWidth >= 375) {
    //     canvas.width = 800; // Adjust the width for screen width 375
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 425
    //   } else if (windowWidth >= 320) {
    //     canvas.width = 800; // Adjust the width for screen width 375
    //     canvas.height = windowHeight * 1; // Adjust the height for screen width 425
    //   } else {
    //     canvas.width = 400; // Adjust the width for screen width 320
    //     canvas.height = windowHeight * 0.6; // Adjust the height for screen width 320
    //   }

    //   ScrollTrigger.update();
    // };

    // const setCanvasSize = () => {
    //   const originalWidth = 1632;
    //   const originalHeight = 918;
    //   const aspectRatio = originalWidth / originalHeight;
    //   const availableWidth = window.innerWidth;

    //   if (availableWidth < 200) {
    //     canvas.width = originalWidth / 2;
    //     canvas.height = originalHeight / 2;
    //     canvas.style.width = "1301px";
    //     canvas.style.height = "100vh";
    //   } else {
    //     canvas.width = originalWidth;
    //     canvas.height = originalHeight;
    //     canvas.style.width = "100%";
    //     canvas.style.height = "100vh";
    //   }
    // };
    // new 7 oct
// const setCanvasSize = () => {
//   const canvas = canvasRef.current;
//   const rect = canvas.getBoundingClientRect();

//   canvas.width = rect.width;
//   canvas.height = rect.height;
// };
const setCanvasSize = () => {
  const canvas = canvasRef.current;
  const parent = sectionRef.current;

  const originalWidth = 1632;
  const originalHeight = 918;
  const aspectRatio = originalWidth / originalHeight;

  const availableWidth = parent.clientWidth;
  const maxHeight = window.innerHeight;

  let canvasWidth = availableWidth;
  let canvasHeight = canvasWidth / aspectRatio;


  
  if (canvasHeight > maxHeight) {
    canvasHeight = maxHeight;
    canvasWidth = canvasHeight * aspectRatio;
  }

  canvas.width = originalWidth;
  canvas.height = originalHeight;

  canvas.style.width = `${canvasWidth}px`;
  canvas.style.height = `${canvasHeight}px`;
};


    setCanvasSize();
    window.addEventListener("resize", setCanvasSize);

    const frameCount = 263;
    // const prefix = process.env.NODE_ENV === "production" ? "/ratnashri-aluminum" : "";
    const currentFrame = (index) =>
      // `${prefix}/Machine_Frames/${(
      `https://storage.googleapis.com/dweck-cdn/ratnashri/Machine_Frames_webp/${(index + 0).toString().padStart(3, "0")}.webp`;
    // https://plywoodassets.royaletouche.com/assets/newframes/factoryzoom/F000.webp
    // https://plywoodassets.royaletouche.com/assets/compressed/factoryzoom/F000.jpg
    const loader = createFrameLoader({
      count: frameCount,
      url: currentFrame,
      target: section,
      getFrame: () => Math.round(airpodsRef.current.frame),
      draw: (img) => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      },
    });

    gsap
      .timeline({
        onUpdate: loader.paint,
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.5,
          end: "+=500%",
        },
      })
      .to(airpodsRef.current, {
        frame: frameCount - 1,
        snap: "frame",
        ease: "none",
        duration: 1,
      });

    return () => {
      loader.destroy();
      window.removeEventListener("resize", setCanvasSize);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);
  // console.log(loadImage(loading));

  const phrase =
    "For those who accept nothing less than the finest. A ply that has it all. Carefully engineered using proprietary 4-stage preservative treatment of select hardwood species, cross-bonded with 100% BWP grade phenolic resins using 4 press technology, a ply that is safe for your home and loved ones with E-0 emissions and fire retardant properties.";

  let refs = useRef([]);
  const body = useRef(null);
  const container = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    createAnimation();
  }, []);

  const createAnimation = () => {
    gsap.to(refs.current, {
      scrollTrigger: {
        trigger: container.current,
        scrub: true,
        start: `top 90%`,
        end: `+=${window.innerHeight / 1.55}`,
      },
      opacity: 1,
      ease: "none",
      stagger: 0.1,
      color: "#c3a464",
    });
  };

  const splitWords = (phrase) => {
    let body = [];
    phrase.split(" ").forEach((word, i) => {
      const letters = splitLetters(word);
      body.push(<p key={word + "_" + i}>{letters}</p>);
    });
    return body;
  };

  const splitLetters = (word) => {
    let letters = [];
    word.split("").forEach((letter, i) => {
      letters.push(
        <span
          key={letter + "_" + i}
          ref={(el) => {
            refs.current.push(el);
          }}
        >
          {letter}
        </span>
      );
    });
    return letters;
  };

  return (
    <section className={styles.fixed_bg_wrapper_factory} id={styles.DesktopFactory}>
      <section ref={sectionRef}>
       <div>
        <motion.div
          initial={{
            opacity: 0,
            y: 80,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: 2,
            },
          }}
          viewport={{ once: true }}
          // className="PrecisionHeadingSec"
        >
          <h2 className={styles.PrecisionHeadingSec} style={{ display: "block" }}>Engineered to perfection</h2>
         </motion.div>
      </div>
        <canvas
          className={styles.canvas_factory_settings}
          ref={canvasRef}
        ></canvas>
      </section>
      {/* <div className={styles.scroll_text_wrapper}>
        <div ref={container} className={styles.main}>
          <div ref={body} className={styles.body}>
            {splitWords(phrase)}
            <h1 className={styles.scroll_text_header}>
              Royale Touché Performance Ply
            </h1>
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default AirpodsAnimation;
