'use client'

import { useState } from "react"
import styles from "./CommandList.module.css"

export default function CommandList({commands} : {commands: string[]}) {
  const [copied, setCopied] = useState<string>("");

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(cmd)
    setTimeout(() => setCopied(""), 1500)
  }

  return (
    <ul className={styles.CommandList}>
      {commands.map((cmd) => (
        <li key={cmd} className={styles.commandItem} >
          <code>{cmd}</code>
          <button
            onClick={() => handleCopy(cmd)}
            className={styles.copyButton}
          >
            {copied === cmd ? "Copied!" : "Copy"}
          </button>
        </li>
      ))}
    </ul>
  )
}