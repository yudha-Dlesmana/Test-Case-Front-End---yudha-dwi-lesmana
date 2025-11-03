import Image from "next/image";
import styles from "./page.module.css";
import Gallery from "@/components/Gallery";
import { ImagesURL } from "@/data/Images"

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>Gallery</h1>
          <Gallery url={ImagesURL}/>
        </div>
      </main>
    </div>
  );
}
