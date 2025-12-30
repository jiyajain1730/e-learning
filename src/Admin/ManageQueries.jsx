import { collection, onSnapshot } from "firebase/firestore"
import { useEffect, useState } from "react"
import { db } from "../Firebase"

export default function ManageQueries() {
    const [QuerieseData, setQueriesData] = useState([])
    useEffect(() => {
        const getData = () => {
            const queriesCollection = collection(db, "queries")

            const unSubscribe = onSnapshot(queriesCollection, (snapShot) => {
                let Queries = snapShot.docs.map((el) => ({
                    id: el.id,
                    ...el.data()
                }))
                setQueriesData(Queries)
            })
            return () => unSubscribe();
        }
        getData()
    }, [])
    const handleReply = (email, subject, message) => {
        const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        window.open(gmailURL, '_blank');
    };
    return (
        <>
            {/* ======= Breadcrumbs ======= */}
            <div className="breadcrumbs" data-aos="fade-in">
                <div className="container">
                    <h2> Manage Queries </h2>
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
                                        <th>S. No.</th>
                                        <th scope="col">Name</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Address</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        QuerieseData?.map((el, index) => ((
                                            <>
                                                <tr>
                                                    <th scope="row">{index + 1}</th>
                                                    <td>{el.name}</td>
                                                    <td>{el.email}</td>
                                                    <td>{el.address}</td>
                                                    <td>{el.subject}</td>
                                                    <td>
                                                        <button className="btn btn-success btn-lg"
                                                            onClick={() => handleReply(el?.email, el?.subject, el?.message)}
                                                        >
                                                            Reply
                                                        </button>                                                    </td>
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