import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Students() {
  const [student, setstudent] = useState([]);
  const [search, setSearch] = useState("");

  const Navigate = useNavigate();

const getStudent = async () => {
  try {
    console.log("Calling API");

    const res = await axios.get("http://localhost:3000/api/getstudent");

    console.log("Response:", res.data);

    setstudent(res.data.user);
  } catch (err) {
    console.log("ERROR:", err);
  }
};

  const handledelete = async (id) => {
    await axios.delete("http://localhost:3000/api/deletenstudent/" + id);
    getStudent();
  };

  const filteredstudents = student.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
      console.log("useEffect running");
    getStudent();
  }, []);

  return (
    <div className="container-fluid p-4">

      <div className="bg-dark text-white text-center py-3 rounded">
        <h3 className="m-0">Students Details</h3>
      </div>

      <div className="d-flex justify-content-start my-3">
        <Link to="/addstudent" className="btn btn-success">
          Add Student
        </Link>
      </div>

      <input
        className="form-control mb-4"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search"
      />

      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center align-middle">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>DOB</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Qualification</th>
              <th>Guardian Name</th>
              <th>Guardian Phone</th>
              <th>Course</th>
              <th>Trainer</th>
              <th>Batch</th>
              <th>Joining Date</th>
              <th>Fees</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredstudents.length > 0 ? (
              filteredstudents.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.phone}</td>
                  <td>{new Date(item.dob).toLocaleDateString()}</td>
                  <td>{item.gender}</td>
                  <td>{item.address}</td>
                  <td>{item.qualification}</td>
                  <td>{item.guardianName}</td>
                  <td>{item.guardianPhone}</td>
                  <td>{item.courseId?.courseName}</td>
                  <td>{item.trainerId?.name}</td>
                  <td>{item.batch}</td>
                  <td>{new Date(item.joiningDate).toLocaleDateString()}</td>
                  <td>₹{item.fees}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => Navigate("/studentUpdate/" + item._id)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm ms-2"
                      onClick={() => handledelete(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="15">No Students Found</td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default Students;