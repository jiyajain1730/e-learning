import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"
import { Link } from "react-router-dom"

export default function Home() {
  const [courseData, setCourseData] = useState([])

  useEffect(() => {
    const courseCollection = collection(db, "courses")

    const unsubscribe = onSnapshot(courseCollection, (snapshot) => {
      const courses = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setCourseData(courses)
    })

    return () => unsubscribe()
  }, [])

  return (
    <>
      {/* ======= Hero Section ======= */}
      <section id="hero" className="d-flex justify-content-center align-items-center">
        <div className="container position-relative" data-aos="zoom-in">
          <h1>
            Learning Today,
            <br />
            Leading Tomorrow
          </h1>
          <h2>Learn real skills from expert instructors</h2>

          <Link to="/courses" className="btn-get-started">
            Get Started
          </Link>
        </div>
      </section>
      {/* End Hero */}

      <main id="main">
        {/* ======= About Section ======= */}
        <section id="about" className="about">
          <div className="container" data-aos="fade-up">
            <div className="row">
              <div className="col-lg-6 order-1 order-lg-2">
                <img src="/assets/img/about.jpg" className="img-fluid" alt="About us" />
              </div>

              <div className="col-lg-6 pt-4 pt-lg-0 order-2 order-lg-1">
                <h3>Learn from industry professionals</h3>
                <p className="fst-italic">
                  Our platform helps students build real-world skills with hands-on projects.
                </p>

                <ul>
                  <li>✔ Certified instructors</li>
                  <li>✔ Affordable pricing</li>
                  <li>✔ Lifetime access</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        {/* End About Section */}

        {/* ======= Counts Section ======= */}
        <section id="counts" className="counts section-bg">
          <div className="container">
            <div className="row counters">
              <div className="col-lg-3 col-6 text-center">
                <span>{courseData.length}</span>
                <p>Courses</p>
              </div>
              <div className="col-lg-3 col-6 text-center">
                <span>1000+</span>
                <p>Students</p>
              </div>
              <div className="col-lg-3 col-6 text-center">
                <span>50+</span>
                <p>Trainers</p>
              </div>
              <div className="col-lg-3 col-6 text-center">
                <span>24/7</span>
                <p>Support</p>
              </div>
            </div>
          </div>
        </section>
        {/* End Counts Section */}

        {/* ======= Popular Courses Section ======= */}
        <section id="popular-courses" className="courses">
          <div className="container" data-aos="fade-up">
            <div className="section-title">
              <h2>Courses</h2>
              <p>Popular Courses</p>
            </div>

            <div className="row">
              {courseData.length === 0 && (
                <p className="text-center">No courses available</p>
              )}

              {courseData.map((course) => (
                <div
                  className="col-lg-4 col-md-6 d-flex align-items-stretch"
                  key={course.id}
                >
                  <div className="course-item">
                    <img
                      src={course.imageUrl}
                      className="img-fluid"
                      alt={course.courseName}
                    />

                    <div className="course-content">
                      <div className="d-flex justify-content-between mb-3">
                        <h4>{course.courseName}</h4>
                        <p className="price">₹ {course.pricing}</p>
                      </div>

                      <p>{course.description}</p>

                      <Link to={`/booking/${course.id}`}>
                        <button className="btn btn-info w-100">
                          Book Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* End Popular Courses Section */}
      </main>
    </>
  )
}
