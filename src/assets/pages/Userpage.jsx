import Data from "./Data"
import { useParams } from "react-router-dom";

function Userpage(){
    let {userName}=useParams()
   let checkingUser=Data.find((user)=>user.username==userName)
   console.log(typeof checkingUser)

    return(
        <>
        <div className=" mt-5 py-5 px-5 bg-white rounded-xl  w-[400px] text-center  mx-auto">
          
<img  className="w-[300px] mx-auto  rounded-xl  object-cover "           src={checkingUser.userImage}  />
          <p className="mt-5 font-bold text-xl ">{checkingUser.username}</p>
          <p className="mt-0 font-bold text-md text-neutral-400 ">{checkingUser.userId}</p>

          
 </div>
        </>
    )
}

export default Userpage;