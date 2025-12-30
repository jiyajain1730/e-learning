import { useState } from "react"
import { db } from "../Firebase"
import axios from "axios"
import { addDoc, collection, Timestamp } from "firebase/firestore"
import { toast } from "react-toastify"


export default function AddCourse() {
  const [courseName, setCourseName] = useState("")
  const [image, setImage] = useState("")
  const [description, setDescription] = useState("")
  const[pricing, setPricing] = useState("")

   const handleAddCourse = async (e) => {
    e.preventDefault();

    try {
      const courseCollection = await collection(db, "courses")

      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "e-learning"); // Replace with your Cloudinary preset
      /*
      formData = {
      file : image,
      upload_preset:VBocProject
      }
      */
      const cloudName = "dfsjfzm6w"; // Replace with your Cloudinary cloud name

      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,

        formData
      );

      const imageUrl = res.data.secure_url

      const newCourse = {
        courseName,
        imageUrl,
        description,
        pricing,
        status: "Active",
        createdAt: Timestamp.now()
      }

      await addDoc(courseCollection, newCourse)
      toast.success("Data added Successfully")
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
          <h2>Add Course</h2>

        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="row mt-5">
            <div className="col-lg-7 mx-auto mt-5 mt-lg-0">
              <form onSubmit={handleAddCourse}


                role="form"
                className="php-email-form"
              >
                <div className="row">
                  <div className="col-md-12 form-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Course Name"
                      style={{ height: 55 }}
                      name={courseName}
                      onChange={(e) => { setCourseName(e.target.value) }}
                    />
                  </div>
                  <div className="col-12 col-sm-12">
                    <label >Image</label>
                    <input
                      type="file"
                      className="form-control bg-light border-0"
                      placeholder="Image "
                      style={{ height: 55 }}
                      onChange={(e) => { setImage(e.target.files[0]) }}
                    />
                  </div>
                </div>

                <div className="col-12 mt-3">
                  <textarea
                    className="form-control bg-light border-0"
                    rows={5}
                    placeholder="Description"
                
                    value={description}
                    onChange={(e) => { setDescription(e.target.value) }}
                  />
                </div>
                 <div className="row">
                  <div className="col-md-12 form-group">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Pricing"
                      style={{ height: 55 }}
                      name={pricing}
                      onChange={(e) => { setPricing(e.target.value) }}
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