import Image from "next/image";
import styles from "@/app/page.module.css"
import UserDetail from '@/component/UserDetail/UserDetail'
import type { User } from '@/types/user'

export default async function Detail({ params }: { params: Promise<{ id:string }> }){
  const { id } = await params

  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
  const user: User = await res.json()
  console.log(`https://jsonplaceholder.typicode.com/users/${id}`)

  return(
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
        <UserDetail user={user}/>
      </main>
    </div>
  )

}