import { useEffect, useState } from "react"
import { db } from "../Firebase"
import axios from "axios"
import { addDoc, collection, doc, getDoc, Timestamp } from "firebase/firestore"
import { toast } from "react-toastify"
import { useNavigate, useParams } from "react-router-dom"
import { getAuth } from "firebase/auth"

export default function Booking() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [contact, setContact] = useState("")
  const [pricing, setPricing] = useState("")
  const [courseName, setCourseName] = useState("")

  const [description, setDescription] = useState("")
  const [prevImage, setPrevImage] = useState("")
  const nav = useNavigate()
  const params = useParams()
  const ID = params.id

  const getData = async () => {
    try {
      const docRef = doc(db, "courses", ID)
      const docSnap = await getDoc(docRef)
      console.log(docSnap.data())
      if (docSnap.exists()) {
        setCourseName(docSnap.data().courseName)
        setPricing(docSnap.data().pricing)
        setDescription(docSnap.data().description)
      }
      else {
        toast.error("Data not found")
      }
    }
    catch (err) {
      toast.error(err.message)
    }
  }

  useEffect(() => {
    getData();
  }, [])

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const bookingCollection = await collection(db, "bookings")
const auth = getAuth()
const user = auth.currentUser

      const newbooking = {
        name,
        email,
        contact,
        pricing,
       description,
       courseName,
       userId: user.uid,
        status: "Active",
        createdAt: Timestamp.now()
      }

      await addDoc(bookingCollection, newbooking)
      toast.success("Booking submitted Successfully!")
      nav("/track-booking")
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
          <h2>Booking</h2>

        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-7 mx-auto mt-5 mt-lg-0">
              <form onSubmit={handleBooking}


                role="form"
                className="php-email-form"
              >
                <div className="row">
                  <div className="col-md-12 form-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      style={{ height: 55 }}
                      name={name}
                      onChange={(e) => { setName(e.target.value) }}
                    />
                  </div>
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
                </div>

                <div className="col-md-12 form-group mt-3 mt-md-0">
                  <input
                    type="text"
                    className="form-control"
                    name="Contact"
                    placeholder="Your Contact"
                    style={{ height: 55 }}
                    value={contact}
                    onChange={(e) => { setContact(e.target.value) }}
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
                  <button type="submit">Save</button>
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