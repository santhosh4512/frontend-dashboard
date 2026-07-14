import { Link } from "react-router-dom";
function Sidebar() {
  return (
    <div className="d-flex">
      
      <div
        className="bg-secondary text-white p-2"
        style={{ width: "150px", minHeight: "100vh" }}
      >
       
        <ul className="nav flex-column">

          

          <li className="nav-item mb-5 ">
            <Link to="/Course" className="nav-link text-dark">
               <i class="bi bi-book"></i> Course   
            </Link>
          </li>

          <li className="nav-item mb-5">
            <Link to="/trainer" className="nav-link text-dark">
               <i class="bi bi-people">  </i>Trainers
            </Link>
          </li>

          <li className="nav-item mb-5">
            <Link to="/Students" className="nav-link text-dark">
               <i class="bi bi-backpack"></i> Students
            </Link>
          </li>

         

          


        </ul>
      </div>

      
      
    </div>
  );
}

export default Sidebar;