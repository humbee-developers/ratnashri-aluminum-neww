import Image from "next/image";
import logo from "@/images/LogoFin.svg";
import styles from "@/components/preloader/style.module.css";

// Brief branded splash. It is pure CSS, so it clears on time even when the
// JavaScript is still downloading on a slow connection.
export default function Preloader() {
  return (
    <div className={styles.introduction} aria-hidden="true">
      <Image src={logo} alt="" className={styles.svgLogoCenterInner} priority />
    </div>
  );
}
