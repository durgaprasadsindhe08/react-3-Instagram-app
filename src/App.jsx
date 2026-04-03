import Navbar from "./assets/components/Navbar"
import {Routes,Route} from "react-router-dom"
import Data from "./assets/pages/Data"
import Home from "./assets/pages/Home"
import Login from "./assets/pages/Login"

import Requests from "./assets/pages/Requests"
import Error from "./assets/pages/Error"
import Userpage from "./assets/pages/Userpage"
{

}
function App(){

  return (
 <>
    <Navbar/>


<Routes>
<Route path="/" element={<div className="flex w-[85%] mx-auto justify-between gap-[15px] flex-wrap">
  {


      Data.map((user)=>{
       return(
        <Home user={user.userId} postImage={user.postImage1} username={user.username} userImage={user.userImage} caption={user.caption} />
       )
      })
    }
</div>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/Request" element={<div className="flex w-[85%] mx-auto justify-between gap-[15px] flex-wrap">
  {


      Data.map((user)=>{
       return(
        <Requests user={user.userId} username={user.username} userImage={user.userImage} />
       )
      })
    }
</div>}/>
<Route path="/:userName" element={<Userpage/>}/>
<Route path="*" element={<Error/>}/>

</Routes>

    </>
  )
}

export default App;