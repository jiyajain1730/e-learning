import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"

export default function Dashboard() {
  const [courseData, setCourseData] = useState([])
   const [QuerieseData, setQueriesData] = useState([])
   const [bookingData, setBookingData] = useState([])
   const [UserData, setUserData] = useState([])
  useEffect(() => {
    const getData = () => {
      const courseCollection = collection(db, "courses")
     
      const unSubscribe = onSnapshot(courseCollection, (snapShot) => {
        let Courses = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data()
        }))
        setCourseData(Courses.length)
      })
      return () => unSubscribe();
    }
    getData()
  }, [])

  useEffect(() => {
    const getData = () => {
      const queriesCollection = collection(db, "queries")

      const unSubscribe = onSnapshot(queriesCollection, (snapShot) => {
        let Queries = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data()
        }))
        setQueriesData(Queries.length)
      })
      return () => unSubscribe();
    }
    getData()
  }, [])

  useEffect(() => {
    const getData = () => {
      const bookingCollection = collection(db, "bookings")

      const unSubscribe = onSnapshot(bookingCollection, (snapShot) => {
        let Booking = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data()
        }))
        setBookingData(Booking.length)
      })
      return () => unSubscribe();
    }
    getData()
  }, [])

   useEffect(() => {
    const getData = () => {
      const userCollection = collection(db, "users")

      const unSubscribe = onSnapshot(userCollection, (snapShot) => {
        let User = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data()
        }))
        setUserData(User.length)
      })
      return () => unSubscribe();
    }
    getData()
  }, [])
  return (
    <>
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2>Dashboard</h2>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-6 footer-contact mt-5">
            <div className="card w-100" style={{ height: "5rem", marginTop: "10px", marginBottom: "10px", marginBottom: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.9" }}>
              <div className="card-body">
                <h5 className="card-title" style={{ marginTop: "10px" }}>👤Total User : {UserData}</h5>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 footer-contact mt-5">
            <div className="card w-100" style={{ height: "5rem", marginTop: "10px", marginBottom: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.9" }}>
              <div className="card-body">
                <h5 className="card-title" style={{ marginTop: "10px" }}>📚Total courses : {courseData}</h5>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 footer-contact mt-5">
            <div className="card w-100" style={{ height: "5rem", marginTop: "10px", marginBottom: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.9" }}>
              <div className="card-body">
                <h5 className="card-title" style={{ marginTop: "10px" }}>🧾Total Booking : {bookingData}</h5>
              </div>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 footer-contact mt-5">
            <div className="card w-100" style={{ height: "5rem", marginTop: "10px", marginBottom: "10px", boxShadow: "0 4px 8px rgba(0,0,0,0.9" }}>
              <div className="card-body">
                <h5 className="card-title" style={{ marginTop: "10px" }}>🙋‍♂️Total Queries : {QuerieseData}</h5>
              </div>
            </div>
          </div>


        </div>

      </div>



    </>

  )
}