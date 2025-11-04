'use client'

import type {Registration} from "@/types/registration"
import { useState } from "react"
import styles from "./FormRegistration.module.css"

export default function FormRegistration(){
  const [registration, setRegistration] = useState<Registration|null>(null)
  const [invalidEmail, setInvalidEmail] = useState<string>("")
  const [invalidPassword, setInvalidPassword] = useState<string>("")
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const passwordRegex = /^.{8,}$/

  const [formData, setFormData] = useState<Registration>({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target
    setFormData(prev => ({...prev, [name]:value}))

    if(name === "email") {
      setInvalidEmail(emailRegex.test(value) ? "" : "Email is invalid")
    }

    if(name === 'password'){
      setInvalidPassword(passwordRegex.test(value)? "" : "Min. 8 characters")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if(!emailRegex.test(formData.email)){
      setInvalidEmail("Email is invalid")
      return 
    }
    if(!passwordRegex.test(formData.password)){
      setInvalidPassword("Min. 8 characters")
      return
    }

    setRegistration(formData)
    setFormData({ 
      name:"", 
      email:"", 
      password:""
    })
  }

  return(
    <div className={styles.formContainer}>
      <h2 className={styles.title}>
        Register
      </h2>
      <form className={styles.form}
        onSubmit={handleSubmit}
      >
        <div className={styles.inputContainer}>
          <input 
            className={styles.input}
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            />
        </div>
        <div className={styles.inputContainer}>
          <input
            className={styles.input}
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            />
          {invalidEmail && <p className={styles.error}>{invalidEmail}</p>}
        </div>
        <div className={styles.inputContainer}>
          <input 
            className={styles.input}
            name="password"
            type="password"
            placeholder="password"
            value={formData.password}
            onChange={handleChange}
          />
          {invalidPassword && <p className={styles.error}>{invalidPassword}</p>}
        </div>
        <button className={styles.button}
        type="submit">
          Send
        </button>
      </form>
      {registration &&
        <div className={styles.result}>
          <h2>Registered</h2>
          <div className={styles.resultData}>
            <p><strong>Name</strong>: {registration.name}</p>
            <p><strong>Email</strong>: {registration.email}</p>
            <p><strong>Password</strong>: {registration.password}</p>
          </div>
        </div>
      }
    </div>
  )
  
  

}