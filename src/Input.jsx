import { useEffect, useState } from "react";
import axios from "axios"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";


function Input() {
  const [trainer, setTrainer] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    specialization: "",
    joiningDate: "",
    salary: "",
    status: "",
  });
  const navigate=useNavigate()
  const {id}=useParams();
  const getid=async(id)=>{
    const res=await axios.get("http://localhost:3000/api/getTrainerById/"+id)
    console.log(res.data);
    setTrainer(res.data)
  }
useEffect(()=>{
    if(id){
        getid(id)
    }
},[id])
  const handleChange = (e) => {
    setTrainer({
      ...trainer,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await axios.put(
          "http://localhost:3000/api/getTrainerByIdUpdate/" + id,
          trainer
        );

        alert("Trainer Updated Successfully");
      } else {
        await axios.post(
          "http://localhost:3000/api/createTrainer",
          trainer
        );

        alert("Trainer Added Successfully");
      }

      navigate("/trainer");
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
       {!id ? (
  <h3 className="mb-4">Add Trainer</h3>
) : (
  <h3 className="mb-4">Update Trainer</h3>
)}

        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={trainer.name}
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
              value={trainer.email}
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
              value={trainer.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Qualification</label>
            <input
              type="text"
              className="form-control"
              name="qualification"
              value={trainer.qualification}
              onChange={handleChange}
              placeholder="Enter Qualification"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Experience (Years)</label>
            <input
              type="number"
              className="form-control"
              name="experience"
              value={trainer.experience}
              onChange={handleChange}
              placeholder="Enter Experience"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Specialization</label>
            <input
              type="text"
              className="form-control"
              name="specialization"
              value={trainer.specialization}
              onChange={handleChange}
              placeholder="Enter Specialization"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Joining Date</label>
            <input
              type="date"
              className="form-control"
              name="joiningDate"
              value={trainer.joiningDate}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Salary</label>
            <input
              type="number"
              className="form-control"
              name="salary"
              value={trainer.salary}
              onChange={handleChange}
              placeholder="Enter Salary"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              name="status"
              value={trainer.status}
              onChange={handleChange}
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <button className="btn btn-success">
            {id ? "Update Trainer" : "Save Trainer"}
          </button>
         

        </form>
      </div>
    </div>
  );
}

export default Input;