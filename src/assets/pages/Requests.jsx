import { Link } from "react-router-dom"

function Requests({user,userImage,username}){
    return(
          <>
      <Link to={`/${username}` } className=" w-[80%]  mx-auto   py-3 px-5  bg-white rounded-xl mt-3">
         
          <div className="flex justify-start items-center gap-[15px] ">
                 <img className="rounded-full w-[50px] h-[50px] object-ceover"     src={userImage} alt="" />
               <div>
                         <p className="text-lg font-bold">{username}</p>
               <p className="text-sm text-neutral-600">{user}</p>
               </div>
          </div>
  
            </Link>
          
          
          </>
    )
}

export default Requests