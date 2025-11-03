'use client'

import { useState } from "react";
import style from './ArticleList.module.css'

type Post = {
  id: number;
  title: string;
  body: string;
}

export default function ArticleLists({ data }: { data: Post[] }){

  const [openId, setOpenId] = useState<number | null>(null);

  const toggleOpen = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className={style.tableContainer}>

    
    <table className={style.table}>
      <thead>
        <tr>
          <th>Title</th>
        </tr>
      </thead>
      <tbody>
        {data.map((post: any, index: number) => (
          <tr key={post.id}>
            <td>
              <div>
                <div className={style.titleRow}>
                {post.title} 
                <button 
                  onClick={() => toggleOpen(post.id)}
                  className={style.button}
                >
                  {openId === post.id ? 'hide' : 'show'}
                </button>
                </div>
                {openId === post.id && (
                  <div className={style.body}>
                    {post.body}
                  </div>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>

  )

}