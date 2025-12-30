import { createUserWithEmailAndPassword } from "firebase/auth"
import React, { useState } from "react"
import { auth, db } from "../Firebase"
import { doc, setDoc, Timestamp } from "firebase/firestore"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"


export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [address, setAddress] = useState("")
  const nav = useNavigate()

  const registerHandle = async (e) => {
    e.preventDefault();
    try {
      const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredentials.user

      const newUser = {
        name,
        email,
        password,
       
        address,
        uid: user.uid,
        role: "user",
        status: "Active",
        createdAt: Timestamp.now()

      }

      const userRef = doc(db, "users", user.uid)

      await setDoc(userRef, newUser)
      toast.success("USER REGISTERED SUCCESSFYLLY")
      nav("/")
    }
    catch (err) {

      console.error(err.code);
      console.error(err.message);
      toast.error(err.message);
    }
  }

  return (
    <>
      {/* ======= Breadcrumbs ======= */}
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2>Register Here </h2>
        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-7 mx-auto mt-5 mt-lg-0">
              <form

                onSubmit={registerHandle}
                role="form"
                className="php-email-form"
              >
                <div className="row">
                  <div className="col-md-12 form-group">
                    <input
                      type="Text"
                      className="form-control bg-light border-0"
                      placeholder="Your Name"
                      style={{ height: 55 }}
                      value={name}
                      onChange={(e) => { setName(e.target.value) }}
                    />
                  </div>
                  <div className="col-md-12 form-group mt-3 mt-md-0">
                    <input
                      type="email"
                      className="form-control bg-light border-0"
                      placeholder="Your Email"
                      style={{ height: 55 }}
                      value={email}
                      onChange={(e) => { setEmail(e.target.value) }}
                    />
                  </div>
                  <div className="col-md-12 form-group mt-3 mt-md-0">
                    <input
                      type="password"
                      className="form-control bg-light border-0"
                      placeholder="Your Password"
                      style={{ height: 55 }}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value) }}
                    />
                  </div>
                </div>
                <div className="col-md-12 form-group mt-3 mt-md-0">
                  <input
                  type="text"
                    className="form-control bg-light border-0"
                    rows={5}
                    placeholder="Address"
                    defaultValue={""}
                    value={address}
                    onChange={(e) => { setAddress(e.target.value) }}
                  />
                </div>

                <div className="my-3">
                  <div className="loading">Loading</div>
                  <div className="error-message" />
                  <div className="sent-message">
                    Your message has been sent. Thank you!
                  </div>
                </div>
                <div className="text-center">
                  <button type="submit">Register</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* End Contact Section */}
      {/* End #main */}
    </>

  )
}