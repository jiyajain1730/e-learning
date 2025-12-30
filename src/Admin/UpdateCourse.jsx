import { createUserWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { auth, db } from '../Firebase'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'

export default function UpdateCourse() {
  const [courseName, setCourseName] = useState("")
  const [image, setImage] = useState("")
  const [description, setDescription] = useState("")
  const [pricing, setPricing] = useState("")
  const [prevImage, setPrevImage] = useState("")
  const nav = useNavigate()
  const params = useParams()
  const ID = params.id

  const getData = async () => {
    try {
      const docRef = doc(db, "courses", ID)
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) {
        setCourseName(docSnap.data().courseName)
        setPrevImage(docSnap.data().imageUrl)
        setDescription(docSnap.data().description)
        setPricing(docSnap.data().pricing)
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

  const UpdateCourse = async (e) => {
    e.preventDefault()

    try {
      let imageUrl = prevImage;

      if (image) {
        const formData = new FormData();
        formData.append("file", image);
        formData.append("upload_preset", "e-learning"); // Replace with your Cloudinary preset
        const cloudName = "dfsjfzm6w"; // Replace with your Cloudinary cloud name

        const res = await axios.post(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          formData
        );

        imageUrl = res.data.secure_url
      }

      const newCourse = {
        courseName,
        imageUrl,
        pricing,
        description,

      }

      const refDoc = doc(db, "courses", ID)

      await updateDoc(refDoc, newCourse)
      toast.success("Data Updated Successfully")
      nav("/admin/manage-course")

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
          <h2>Update Course</h2>
        </div>
      </div>
      {/* End Breadcrumbs */}
      {/* ======= Contact Section ======= */}
      <div className="container" data-aos="fade-up">
        <div className="row mt-5">
          <div className="col-lg-7 mx-auto mt-5 mt-lg-0">
            <form onSubmit={UpdateCourse}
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
                    value={courseName}
                    onChange={(e) => { setCourseName(e.target.value) }}
                  />
                </div>
                <div className="col-12 col-sm-12">
                  <label >Image</label>
                  <img src={prevImage} height={100} alt="" />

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
              <div className="col-12 mt-3">
                <textarea
                  className="form-control bg-light border-0"
                  rows={5}
                  placeholder="Description"

                  value={description}
                  onChange={(e) => { setDescription(e.target.value) }}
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
      {/* End Contact Section */}
      {/* End #main */}
    </>

  )
}