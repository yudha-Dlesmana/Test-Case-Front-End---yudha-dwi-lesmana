'use client'

import styles from './UserList.module.css'
import type { User } from '@/types/user'
import Link from 'next/link'

export default function UserList({users}: {users: User[]}){
  return (
    <div className={styles.tableContainer}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>No</th>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((users, index) => (
          <tr key={users.id}>
            <td>{index + 1}</td>
            <td>{users.name}</td>
            <td>{users.username}</td>
            <td>{users.email}</td>
            <td>
              <Link 
                href={`/users/${users.id}`}
                className={styles.link}
              >
                Detail
              </Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  )

}