import { useState } from "react"
import { db } from "../Firebase"
import { addDoc, collection, Timestamp } from "firebase/firestore"
import { toast } from "react-toastify"
import { useNavigate } from "react-router-dom"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [subject, setSubject] = useState("")
  const nav=useNavigate()


  const handleAddqueries = async (e) => {
    e.preventDefault();

    try {
      const queriesCollection = await collection(db, "queries")


      const Addqueries = {
        name,
        email,
        address,
        createdAt: Timestamp.now()
      }

      await addDoc(queriesCollection, Addqueries)
      toast.success("Data added Successfully")
      nav("/")
      /*
      
res = {
data:{
secu
}
}
 
      */
    }
    catch (err) {
      toast.error(err.message)
      console.log(err.code)
      console.log(err.message)
    }
  }
  return (
    <>
      {/* ======= Breadcrumbs ======= */}
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2>Contact Us</h2>
        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div data-aos="fade-up">
          <iframe 
            style={{ border: 0, width: "100%", height: 350 }}
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621"
            frameBorder={0}
            allowFullScreen=""
          />
        </div>
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-4">
              <div className="info">
                <div className="address">
                  <i className="bi bi-geo-alt" />
                  <h4>Location:</h4>
                  <p>A108 Adam Street, New York, NY 535022</p>
                </div>
                <div className="email">
                  <i className="bi bi-envelope" />
                  <h4>Email:</h4>
                  <p>info@example.com</p>
                </div>
                <div className="phone">
                  <i className="bi bi-phone" />
                  <h4>Call:</h4>
                  <p>+1 5589 55488 55s</p>
                </div>
              </div>
            </div>
            <div className="col-lg-8 mt-5 mt-lg-0">
              <form onSubmit={handleAddqueries}
              
                role="form"
                className="php-email-form"
              >
                <div className="row">
                  <div className="col-md-6 form-group">
                    <input
                      type="Text"
                      className="form-control bg-light border-0"
                      placeholder="Your Name"
                      style={{ height: 55 }}
                      value={name}
                      onChange={(e) => { setName(e.target.value) }}
                    />
                  </div>
                  <div className="col-md-6 form-group mt-3 mt-md-0">
                    <input
                      type="email"
                      className="form-control bg-light border-0"
                      placeholder="Your Email"
                      style={{ height: 55 }}
                      value={email}
                      onChange={(e) => { setEmail(e.target.value) }}
                    />
                  </div>
                </div>
                <div className="form-group mt-3">
                  <input
                    type="text"
                    className="form-control bg-light border-0"
                    placeholder="Your Address"
                    style={{ height: 55 }}
                    value={address}
                    onChange={(e) => { setAddress(e.target.value) }}
                  />
                </div>
                <div className="form-group mt-3">
                  <input
                   type="text"
                    className="form-control bg-light border-0"
                    placeholder="Your Subject"
                    style={{ height: 55 }}
                    value={subject}
                    onChange={(e) => { setSubject(e.target.value) }}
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
                  <button type="submit">Send Message</button>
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