export default function About() {
    return (
        <>
            <main id="main">
                {/* ======= Breadcrumbs ======= */}
                <div className="breadcrumbs" data-aos="fade-in">
                    <div className="container">
                        <h2>About Us</h2>
                        <p>
                           
                        </p>
                    </div>
                </div>
                {/* End Breadcrumbs */}

                {/* ======= About Section ======= */}
                <section id="about" className="about">
                    <div className="container" data-aos="fade-up">
                        <div className="row">
                            <div
                                className="col-lg-6 order-1 order-lg-2"
                                data-aos="fade-left"
                                data-aos-delay={100}
                            >
                                <img
                                    src="assets/img/about.jpg"
                                    className="img-fluid"
                                    alt="Online learning"
                                />
                            </div>

                            <div className="col-lg-6 pt-4 pt-lg-0 order-2 order-lg-1 content">
                                <h3>
                                    Empowering learners through accessible and practical education
                                </h3>

                                <p className="fst-italic">
                                    Our mission is to make learning accessible to everyone, anywhere,
                                    by providing affordable and high-quality online courses.
                                </p>

                                <ul>
                                    <li>
                                        <i className="bi bi-check-circle" /> Expert-led courses designed
                                        for real-world skills.
                                    </li>
                                    <li>
                                        <i className="bi bi-check-circle" /> Flexible learning with
                                        lifetime access to course materials.
                                    </li>
                                    <li>
                                        <i className="bi bi-check-circle" /> Certificates to showcase
                                        your achievements and boost your career.
                                    </li>
                                </ul>

                                <p>
                                    Whether you are a student, professional, or lifelong learner, our
                                    platform helps you learn at your own pace and achieve your goals
                                    with confidence.
                                </p>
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
                                <span
                                    data-purecounter-start={0}
                                    data-purecounter-end={5000}
                                    data-purecounter-duration={1}
                                    className="purecounter"
                                />
                             </div>

                           
                         
                        </div>
                    </div>
                </section>
                {/* End Counts Section */}

                {/* ======= Testimonials Section ======= */}
                <section id="testimonials" className="testimonials">
                    <div className="container" data-aos="fade-up">
                        <div className="section-title">
                            
                          

                        </div>
                    </div>
                </section>
                {/* End Testimonials Section */}
            </main>
            {/* End #main */}
        </>
    );
}
