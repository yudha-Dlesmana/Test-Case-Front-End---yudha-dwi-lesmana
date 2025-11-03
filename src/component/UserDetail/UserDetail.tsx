'use client'

import { User } from "@/types/user";
import styles from "./UserDetail.module.css"
export default function UserDetail({user}: {user: User}){

  return (
    <div className={styles.container}>
      <h1 className={styles.name}>{user.name}</h1>
      <p className={styles.username}>@{user.username}</p>

      <section className={styles.section}>
        <h3>Contact</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
      </section>

      <section className={styles.section}>
        <h3>Address</h3>
        <p>{user.address.street}, {user.address.suite}</p>
        <p>{user.address.city} - {user.address.zipcode}</p>
        <p>Geo: {user.address.geo.lat}, {user.address.geo.lng}</p>
      </section>

      <section className={styles.section}>
        <h3>Company</h3>
        <p><strong>Name:</strong> {user.company.name}</p>
        <p><strong>CatchPhrase:</strong> {user.company.catchPhrase}</p>
        <p><strong>BS:</strong> {user.company.bs}</p>
      </section>
    </div>
  )
}