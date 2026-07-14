import React from 'react'
import { Link } from 'react-router-dom'

function Attendance() {
  return (
    <div className="container-fluid p-4">

     
      <div className="bg-dark text-white text-center py-3 rounded">
        <h3 className="m-0">Attendance Details</h3>
      </div>

     
      <div className="d-flex justify-content-start my-3">
        <Link to="/input" className="btn btn-success">
           Add Attendance
        </Link>
      </div>
<div><input className="w-100 mb-4" type="Search"  placeholder="Search"/></div>
<div/>
      </div>                
  )
}

export default Attendance
