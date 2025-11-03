'use client'

import Image from "next/image";
import styles from "./Gallery.module.css"

export default function Gallery({ url }: { url: string[] }) {
  

  return (
    <div className={styles.gallery}>
      {url.map((src, index) => (
        <div key={index} className={styles.imagesWrapper}>
          <Image
            src={src}
            width={300}
            height={200}
            alt={`images ${index + 1}`}
            style={{objectFit: "cover"}}
            blurDataURL={`${src}?blur`}
          />
        </div>
      ))}
    </div>
  )
}

