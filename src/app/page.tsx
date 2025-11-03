import Image from "next/image";
import styles from "./page.module.css";
import ArticleLists from "@/components/ArticleList/ArticleList";

export default async function Home() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  const data = await res.json();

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
          <h1>Daftar artikel</h1>
          <ArticleLists data={data}/>
        </div>
      </main>
    </div>
  );
}
