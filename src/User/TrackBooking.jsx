import { collection, deleteDoc, doc, getFirestore, onSnapshot, query, where } from "firebase/firestore"
import { useEffect, useState } from "react"

import { toast } from "react-toastify"
import { Link } from "react-router-dom"
import { getAuth } from "firebase/auth"


export default function TrackBooking() {
 const [data, setData] = useState([]);
    const [user, setUser] = useState(null);
    const auth = getAuth();
    const db = getFirestore();

    useEffect(() => {
        let unsubscribeBooking = null;

        const unsubscribeAuth = auth.onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                unsubscribeBooking = getBookingData(currentUser.uid);
            } else {
                setUser(null);
                setData([]);
            }
        });

        // Cleanup
        return () => {
            if (unsubscribeBooking) unsubscribeBooking();
            unsubscribeAuth();
        };
    }, []);

    const getBookingData = (userId) => {
        const bookingCollection =query(
            collection(db, "bookings"),
            where("userId", "==", userId)
        );

        const unsubscribe = onSnapshot(bookingCollection, (snapshot) => {
            const bookings = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setData(bookings);
        });

        return  () => unsubscribe;
    };

  return (
    <>
      {/* ======= Breadcrumbs ======= */}
      <div className="breadcrumbs" data-aos="fade-in">
        <div className="container">
          <h2>Track Booking</h2>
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
                    data?.map((el,index) =>((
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