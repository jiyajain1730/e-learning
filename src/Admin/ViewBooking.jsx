import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"
import { toast } from "react-toastify"
import { Link } from "react-router-dom"


export default function ViewBooking() {
  const [bookingData, setBookingData] = useState([])
  useEffect(() => {
    const getData = () => {
      const bookingCollection = collection(db, "bookings")

      const unSubscribe = onSnapshot(bookingCollection, (snapShot) => {
        let Booking = snapShot.docs.map((el) => ({
          id: el.id,
          ...el.data()
        }))
        setBookingData(Booking)
      })
      return () => unSubscribe();
    }
    getData()
  }, [])

   const deleteData = async(id) =>{
      try{
          const refDoc = doc(db,"courses",id)
          await deleteDoc(refDoc)
          toast.success("Data deleted Successfully")
          
      }
      catch(err){
          toast.error(err.message)
  
      }
   }

  return (
    <>
      {/* ======= Breadcrumbs ======= */}
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2>View Booking</h2>
        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-12 mx-auto mt-5 mt-lg-0 table-responsive">
              <table class="table">
                <thead>
                  <tr>
                    <th scope="col">S.No</th>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Contact</th>
                    <th scope="col">Pricing</th>
                    <th scope="col">CourseName</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    bookingData?.map((el,index) =>((
                      <>
                        <tr>
                          <th scope="row">{index + 1}</th>
                          <td>{el.name}</td>
                           <td>{el.email}</td>
                            <td>{el.contact}</td>
                             <td>{el.pricing}</td>
                              <td>{el.courseName}</td>
                          <td>{el.description}</td>
                         
                        </tr>
                      </>
                    )))
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      {/* End Contact Section */}
      {/* End #main */}
    </>

  )
}