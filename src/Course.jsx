import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'


function Course() {
    const [course,setcourse]=useState([]);
    const [search,setSearch]=useState("");
    const Navigate=useNavigate()

const getcourse=async ()=>{
    const res=await axios.get("http://localhost:3000/api/getCourse")
    console.log(res.data.user);
    setcourse(res.data.user);
}
const handledelete =async(id)=>{
   await axios.delete("http://localhost:3000/api/deletensssCourse/"+id);
    getcourse();
}
const filteredcourses = course.filter((course) => {
  return (
    course.courseName.toLowerCase().includes(search.toLowerCase()) 
   
  );
});
useEffect(()=>{
     getcourse()
},[])

  return (
    <div className="container-fluid p-4">

     
      <div className="bg-dark text-white text-center py-3 rounded">
        <h3 className="m-0">Course Details</h3>
      </div>

     
      <div className="d-flex justify-content-start my-3">
        <Link to="/addcourse" className="btn btn-success">
           Add Course
        </Link>
      </div>
<div><input className="w-100 mb-4" type="Search" onChange={(e)=>setSearch(e.target.value)} placeholder="Search"/></div>
 
      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center align-middle">

          <thead className="table-dark">
            <tr>
              <th> courseName</th>
              <th>description</th>
              <th>duration</th>
              <th>fees</th>
              <th> syllabus</th>
              <th>mode</th>
              <th>trainerId</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredcourses.length > 0 ? (
  filteredcourses.map((course) => (
                <tr key={course._id}>
                  <td>{course.courseName}</td>
                  <td>{course.description}</td>
                  <td>{course.duration}</td>
                  <td>{course.fees}</td>
                  <td>{course. syllabus}</td>
                  <td>{course.mode}</td>
                  <td>₹{course.trainerId?.name}</td>
                 
                  <td><button className="btn btn-warning p-1" onClick={()=>{Navigate("/updatecourse/"+course._id)}}>Edit</button> <button className="btn btn-primary m-2" onClick={()=>handledelete(course._id)}>Delete</button></td>
                   
                </tr>
              ))
            )  : (
    <tr>
      <td colSpan="9" className="text-center">
        No courses Found
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>

    </div>
  )
     
  
}

export default Course
