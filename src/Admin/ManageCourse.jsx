import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"
import { toast } from "react-toastify"
import { Link } from "react-router-dom"


export default function ManageCourse() {
  const [courseData, setCourseData] = useState([])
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
          <h2> Manage Course</h2>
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
                    <th scope="col">CourseName</th>
                    <th scope="col">Image</th>
                     <th scope="col">Pricing</th>
                    <th scope="col">Description</th>
                    <th scope="col">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {
                     courseData?.map((el,index) =>((
                      <>
                        <tr>
                          <th scope="row">{index + 1}</th>
                          <td>{el.courseName}</td>
                          <td><img src={el.imageUrl} height={100} alt="" /></td>
                             <td>{el.pricing}</td>
                          <td>{el.description}</td>
                          <td>
                         <button className="btn btn-danger" onClick={() => deleteData(el.id)}>Delete</button>
                             <Link to={"/admin/update-course/"+el.id}> <button className="btn btn-info">Update</button></Link>
                          </td>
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