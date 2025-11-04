import Image from "next/image";
import styles from "./page.module.css";
import { commands } from "@/data/command";
import CommandList from "@/components/CommandList";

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
          <h1>Test Case Front end.</h1>
          <p>
            Setiap soal dikerjakan pada branch masing-masing.<br />
            Gunakan perintah berikut untuk berpindah ke branch yang sesuai:
            </p>
          <CommandList commands={commands} />
          
        </div>
      </main>
    </div>
  );
}
