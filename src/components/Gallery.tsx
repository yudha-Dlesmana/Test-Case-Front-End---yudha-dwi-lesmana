'use client'

import Image from "next/image";
import styles from "./Gallery.module.css"
import { useState } from "react";

export default function Gallery({ url }: { url: string[] }) {
  const [selectImage, setSelectImage] = useState<string | null>(null)
  

  return (
    <>
    <div className={styles.gallery}>
      {url.map((src, index) => (
        <div 
          key={index} 
          className={styles.imageWrapper}
          onClick={() => setSelectImage(src)}
        >
          <Image
            src={src}
            width={300}
            height={200}
            alt={`images ${index + 1}`}
            style={{objectFit: "cover"}}
          />
        </div>
      ))}

      {selectImage && (
        <div 
          className={styles.lightbox}
          onClick={() => setSelectImage(null)}
        >
          <Image 
          src={selectImage}
          width={600}
          height={500}
          alt="Selected"
          placeholder="blur"
          blurDataURL={`${selectImage}?blur`}/>
        </div>
      )}
    </div>
    </>
    
  )
}

