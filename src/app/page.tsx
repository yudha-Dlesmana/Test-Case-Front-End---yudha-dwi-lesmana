import Image from "next/image";
import styles from "./page.module.css";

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
          <h1>API Routes</h1>
          <p>
            Akses endpoint data produk melalui link berikut:&nbsp;
            <a
              href="http://localhost:3000/api/products"
              target="_blank"
              rel="noopener noreferrer"
            >
              /api/products
            </a>{" "}
            
          </p>
        </div>
        
      </main>
    </div>
  );
}
