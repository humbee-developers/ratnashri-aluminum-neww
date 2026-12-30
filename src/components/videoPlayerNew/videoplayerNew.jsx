"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import poster from "@/images/film-poster.webp";
import styles from "@/components/videoPlayerNew/videoplayerNew.module.css";

export default function VideoPlayer() {
  // YouTube's player is only requested once someone presses play.
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0, transition: { duration: 2 } }}
        viewport={{ once: true }}
        className={styles.containerOneText}
      >
        <h2 className={styles.containerOneInner}>
          How We Shape Aluminium Inside Ratnashri Aluminium
        </h2>
      </motion.div>

      <div className={styles.containerOne}>
        {isPlaying ? (
          <iframe
            className={styles.player}
            src="https://www.youtube.com/embed/qThH76yTfsU?autoplay=1&rel=0"
            title="Ratnashri Aluminium corporate film"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className={styles.posterButton}
            onClick={() => setIsPlaying(true)}
            aria-label="Play the Ratnashri Aluminium corporate film"
          >
            <Image
              src={poster}
              alt="Ratnashri Aluminium extrusion plant seen from above"
              className={styles.poster}
            />
            <span className={styles.playIcon} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
