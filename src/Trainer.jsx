import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Trainer() {
  const [trainers, setTrainers] = useState([]);
  const [search,setSearch]=useState("")
  const Navigate=useNavigate()

  const handleGet = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/getTrainer");
      setTrainers(res.data.user);
     
    } catch (err) {
      console.log(err);
      alert("Failed to fetch trainers");
    }
  };
  const handledelete=async(id)=>{
        await axios.delete("http://localhost:3000/api/Trainerdeleten/" +id)
        handleGet();
  }
const filteredTrainers = trainers.filter((trainer) => {
  return (
    trainer.name.toLowerCase().includes(search.toLowerCase()) ||
    trainer.email.toLowerCase().includes(search.toLowerCase()) ||
    trainer.phone.toString().includes(search) ||
    trainer.qualification.toLowerCase().includes(search.toLowerCase()) ||
    trainer.specialization.toLowerCase().includes(search.toLowerCase()) ||
    trainer.status.toLowerCase().includes(search.toLowerCase())
  );
});
  useEffect(() => {
    handleGet();
  }, []);

  return (
    <div className="container-fluid p-4">

     
      <div className="bg-dark text-white text-center py-3 rounded">
        <h3 className="m-0">Trainer Details</h3>
      </div>

     
      <div className="d-flex justify-content-start my-3">
        <Link to="/input" className="btn btn-success">
           Add Trainer
        </Link>
      </div>
<div><input className="w-100 mb-4" type="Search"value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search"/></div>

      
      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center align-middle">

          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Qualification</th>
              <th>Experience</th>
              <th>Specialization</th>
              <th>Joining Date</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredTrainers.length > 0 ? (
  filteredTrainers.map((trainer) => (
                <tr key={trainer._id}>
                  <td>{trainer.name}</td>
                  <td>{trainer.email}</td>
                  <td>{trainer.phone}</td>
                  <td>{trainer.qualification}</td>
                  <td>{trainer.experience}</td>
                  <td>{trainer.specialization}</td>
                  <td>
                    {new Date(trainer.joiningDate).toLocaleDateString()}
                  </td>
                  <td>₹{trainer.salary}</td>
                  <td>{trainer.status}</td>
                  <td><button className="btn btn-warning p-1" onClick={()=>(Navigate("/Update/"+trainer._id))}>Edit</button> <button className="btn btn-primary m-2" onClick={()=>handledelete(trainer._id)}>Delete</button></td>
                   
                </tr>
              ))
            )  : (
    <tr>
      <td colSpan="9" className="text-center">
        No Trainers Found
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>

    </div>
  );
}

export default Trainer;