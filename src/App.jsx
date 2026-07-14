import Home from "./Home"
import Input from "./Input"
import Trainer from "./Trainer"
import Course from "./Course"
import Attendance from "./Attendance"
import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Students from "./Students"
import Addcourse from "./Addcourse"
import Addstudent from "./Addstudent"


function App() {
 return(
  <>
  <Router>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/trainer" element={ <Trainer/>}/>
      <Route path="/input" element={<Input/>}/>
      <Route path="/update/:id" element={<Input/>}/>
      <Route path="/Course" element={ <Course/>}/>
      <Route path="/Attendance" element={ <Attendance/>}/>
      <Route path="/Students" element={ <Students/>}/>
      <Route path="/addcourse" element={ <Addcourse/>}/>
      <Route path="/updatecourse/:id" element={<Addcourse/>}/>
      <Route path="/addstudent" element={ <Addstudent/>}/>

    </Routes>


  </Router>
  
  </>
 )
}

export default App
