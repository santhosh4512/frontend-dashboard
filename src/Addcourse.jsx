import React from 'react'
import { useEffect,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import axios from 'axios';
function Addcourse() {
    const [course, setcourse] = useState({
   courseName:"",
    description:"",
    duration:"",
    fees:"",
    syllabus:"",
    mode:"",
  trainerId:"",
      });
      const [trainer,settrainer]=useState([]);
      const navigate=useNavigate();
      const {id}=useParams()
      
      const getTrainer=async()=>{
        const ress=await axios.get("http://localhost:3000/api/getTrainer")
        settrainer(ress.data.user);
      }
      const getCourseId=async(id)=>{
        const res=await axios.get("http://localhost:3000/api/getCourseByIdsss/"+id)
        
        setcourse(res.data)
      }
      useEffect(()=>{
    if(id){
       getCourseId(id)
    }
},[id])
   
    useEffect(()=>{
        getTrainer()
    },[])
      const handleChange = (e) => {
        setcourse({
          ...course,
          [e.target.name]: e.target.value,
        });
      };
    
   const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (id) {
        await axios.put(
          "http://localhost:3000/api/getCourseByIdsssupdate/" + id,
          course
        );

        alert("Course Updated Successfully");
      } else {
        await axios.post(
          "http://localhost:3000/api/createsssCourse",
          course
        );

        alert("Course Added Successfully");
      }

      navigate("/course");
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };
  
      return (
        <div className="container mt-4">
          <div className="card shadow p-4">
        {id?(<h3 className="mb-4">Update course</h3>):(<h3 className="mb-4">Add course</h3>)}   
      
   
    
            <form onSubmit={handleSubmit}>
    
              <div className="mb-3">
                <label className="form-label">courseName</label>
                <input
                  type="text"
                  className="form-control"
                  name="courseName"
                  value={course.courseName}
                  onChange={handleChange}
                  placeholder="Enter courseName"
                />
              </div>
    
              <div className="mb-3">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  className="form-control"
                  name="description"
                  value={course.description}
                  onChange={handleChange}
                  placeholder="Enter Description"
                />
              </div>
    
              <div className="mb-3">
                <label className="form-label">duration</label>
                <input
                  type=""
                  className="form-control"
                  name="duration"
                  value={course.duration}
                  onChange={handleChange}
                  placeholder="Enter duration "
                />
              </div>
    
              <div className="mb-3">
                <label className="form-label"> fees</label>
                <input
                  type="number"
                  className="form-control"
                  name="fees"
                  value={course.fees}
                  onChange={handleChange}
                  placeholder="Enter  fees"
                />
              </div>
    
              <div className="mb-3">
                <label className="form-label">syllabus</label>
                <input
                  type="text"
                  className="form-control"
                  name="syllabus"
                  value={course.syllabus}
                  onChange={handleChange}
                  placeholder="Enter syllabus"
                />
              </div>
    
            
    
    
              <div className="mb-3">
                <label className="form-label"> Mode</label>
                <select
                  className="form-select"
                  name="mode"
                  value={course.mode}
                  onChange={handleChange}
                >
                  <option value="">Select  mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
             <div className="mb-3">
  <label className="form-label">Trainer</label>

  <select
    className="form-select"
    name="trainerId"
    value={course.trainerId}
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
               {id?"Update Course":"Save course"} 
              </button>
             
    
            </form>
          </div>
        </div>
      );
  
}

export default Addcourse
