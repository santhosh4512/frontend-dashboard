import { useEffect, useState } from "react";
import axios from "axios"

import { useNavigate } from "react-router-dom";



function Addstudent() {
const [student, setStudent] = useState({
  name: "",
  email: "",
  phone: "",
  dob: "",
  gender: "",
  address: "",
  qualification: "",
  guardianName: "",
  guardianPhone: "",
  courseId: "",
  trainerId: "",
  batch: "",
  joiningDate: "",
  fees: "",
});
const[course,setcourse]=useState([]);
const[trainer,settrainer]=useState([]);
const navigate=useNavigate()

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };
   const getTrainer=async()=>{
        const ress=await axios.get("http://localhost:3000/api/getTrainer")
        settrainer(ress.data.user);
      }
       const getcourse=async()=>{
        const ress=await axios.get("http://localhost:3000/api/getCourse")
        setcourse(ress.data.user);
      }
     useEffect(() => {
  getTrainer();
  getcourse();
}, []);
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.post("http://localhost:3000/api/createstudent", student);
    alert("Student Added Successfully");
    navigate("/students");
  } catch (err) {
    console.log(err);
  }
};

 
  return (
    <div className="container mt-4">
  <div className="card shadow p-4">
    <h3 className="mb-4">Add Student</h3>

    <form onSubmit={handleSubmit}>

      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          type="text"
          className="form-control"
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter Name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter Email"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Phone</label>
        <input
          type="number"
          className="form-control"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          placeholder="Enter Phone"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">DOB</label>
        <input
          type="date"
          className="form-control"
          name="dob"
          value={student.dob}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Gender</label>
        <select
          className="form-select"
          name="gender"
          value={student.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Address</label>
        <textarea
          className="form-control"
          name="address"
          value={student.address}
          onChange={handleChange}
          placeholder="Enter Address"
        ></textarea>
      </div>

      <div className="mb-3">
        <label className="form-label">Qualification</label>
        <input
          type="text"
          className="form-control"
          name="qualification"
          value={student.qualification}
          onChange={handleChange}
          placeholder="Enter Qualification"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Guardian Name</label>
        <input
          type="text"
          className="form-control"
          name="guardianName"
          value={student.guardianName}
          onChange={handleChange}
          placeholder="Enter Guardian Name"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Guardian Phone</label>
        <input
          type="number"
          className="form-control"
          name="guardianPhone"
          value={student.guardianPhone}
          onChange={handleChange}
          placeholder="Enter Guardian Phone"
        />
      </div>

        <div className="mb-3">
  <label className="form-label">Course</label>

  <select
    className="form-select"
    name="courseId"
    value={student.courseId}
    onChange={handleChange}
  >
    <option value="">Select Course</option>

    {course.map((item) => (
      <option key={item._id} value={item._id}>
        {item.courseName}
      </option>
    ))}
  </select>
</div>

      <div className="mb-3">
        <label className="form-label">Batch</label>
        <input
          type="number"
          className="form-control"
          name="batch"
          value={student.batch}
          onChange={handleChange}
          placeholder="Enter Batch"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Joining Date</label>
        <input
          type="date"
          className="form-control"
          name="joiningDate"
          value={student.joiningDate}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Fees</label>
        <input
          type="number"
          className="form-control"
          name="fees"
          value={student.fees}
          onChange={handleChange}
          placeholder="Enter Fees"
        />
      </div>
        <div className="mb-3">
  <label className="form-label">Trainer</label>

  <select
    className="form-select"
    name="trainerId"
    value={student.trainerId}
    onChange={handleChange}
  >
    <option value="">Select Trainer</option>

    {trainer.map((item) => (
      <option key={item._id} value={item._id}>
        {item.name}
      </option>
    ))}
  </select>
</div>

      <button className="btn btn-success">
        Save Student
      </button>

    </form>
  </div>
</div>
  );
}

export default Addstudent;