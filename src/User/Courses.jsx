import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"
export default function Courses(){
  const [courseData, setCourseData] = useState([])
   const nav = useNavigate()
    useEffect(() => {
      const getData = () => {
        const courseCollection = collection(db, "courses")
        const unSubscribe = onSnapshot(courseCollection, (snapShot) => {
          let Courses = snapShot.docs.map((el) => ({
            id: el.id,
            ...el.data()
          }))
          setCourseData(Courses)
        })
        return () => unSubscribe();
      }
      getData()
    }, [])
    return(
        <>
  <main id="main" data-aos="fade-in">
    {/* ======= Breadcrumbs ======= */}
    <div className="breadcrumbs">
      <div className="container">
        <h2>Courses</h2>
      </div>
    </div>
    {/* End Breadcrumbs */}
    {/* ======= Courses Section ======= */}
    <section id="courses" className="courses">
      <div className="container" data-aos="fade-up">
        <div className="row" data-aos="zoom-in" data-aos-delay={100}>
          {
            courseData?.map((el) =>((
              <>
               <div className="col-lg-4 col-md-6 d-flex align-items-stretch">
            <div className="course-item">
              <img
                src={el.imageUrl}
                className="img-fluid"
                alt="..."
                height={200}
              />
              <div className="course-content">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4>{el.courseName}</h4>
                  <p className="price">₹ {el.pricing}</p>
                </div>
                
                <p>
                  {el.description}
                </p>
               <Link to={"/booking/"+el.id}> <button className="btn btn-info">Book Now</button></Link>
               
              </div>
            </div>
            
          </div>{" "}
              </>
            )))
          }
         
          {/* End Course Item*/}
         
          {/* End Course Item*/}
         
          {/* End Course Item*/}
        </div>
      </div>
    </section>
    {/* End Courses Section */}
  </main>
  {/* End #main */}
</>

    )
}