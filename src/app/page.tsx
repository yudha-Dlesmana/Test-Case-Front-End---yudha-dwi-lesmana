import Image from "next/image";
import styles from "./page.module.css";
import FormRegistration from "@/components/FormRegistration/FormRegistration";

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
        <h1>User Registration</h1>
        <FormRegistration/>
      </main>
    </div>
  );
}
