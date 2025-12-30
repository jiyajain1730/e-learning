import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { auth, db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";


export default function AdminLogin() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const nav = useNavigate()
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredentials = await signInWithEmailAndPassword(auth, email, password)
      const user = userCredentials.user

      const userRef = doc(db, "users", user.uid);
      const userSnap = getDoc(userRef);

      if ((await userSnap).exists()) {
        const userData1 = (await userSnap).data()

        if (userData1.role = "admin" && userData1.status ==="active") {
          toast.success("Login Successfully")
          nav("/admin")
        }
        else {
          signOut(auth)
          toast.error("Acees Denied")
        }
      }
      else {
        toast.error("Data not found")
      }
    }
    catch (err) {
      toast.error(err.message)
      console.log(err.message)
    }
  }
  return (
    <>
      {/* ======= Breadcrumbs ======= */}
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2> Admin Login  </h2>
        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-7 mx-auto mt-5 mt-lg-0">
              <form onSubmit={handleAdminLogin}
                role="form"
                className="php-email-form">
                <div className="row">
                  <div className="col-md-12 form-group">
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      placeholder="Your Email"
                      style={{ height: 55 }}
                      value={email}
                      onChange={(e) => { setEmail(e.target.value) }}
                    />
                  </div>
                  <div className="col-md-12 form-group mt-3 mt-md-0">
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      placeholder="Your Paasword"
                      style={{ height: 55 }}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value) }}
                    />
                  </div>
                </div>
                <div className="my-3">
                  <div className="loading">Loading</div>
                  <div className="error-message" />
                  <div className="sent-message">
                    Your message has been sent. Thank you!
                  </div>
                </div>
                <div className="text-center">
                  <button type="submit">Login</button>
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