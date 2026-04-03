

import { Link } from "react-router-dom"
function Navbar(){
    return (
    <>
<div className="bg-white py-5 px-3  border border-b-neutral-400">
          <div className="flex mx-auto     items-center  justify-between w-[85%]">
            <h1 className="text-3xl font-bold ">Instagram </h1>
           <div  className="flex gap-[15px]">
            <Link to="/" className="font-bold text-lg ">Home</Link>
            <Link  to="/Request" className="font-bold text-lg ">Request</Link>
            <Link to="/login" className="font-bold text-lg ">LogIn</Link>
           </div>
        
          </div>
</div>
    </>
    )
}

export default Navbar