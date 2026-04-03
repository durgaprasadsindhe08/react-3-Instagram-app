import { useState } from "react"

function Home({userId,userImage,postImage, username, caption}){
   let [followingPeoples,setState]=useState(false)
   function followingHandler(){
     setState((prev)=>{
        return !prev
     })
   }
   function alerting(){
       alert(`you are following ${username}`)
   }
   
    return (
        <>
         <div className="bg-white w-[240px] mx-auto rounded-xl p-2 mt-3">
          <div className="flex justify-between items-center gap-[10px]">
     <div className="flex items-center gap-[10px]">
               <img className="w-[30px] h-[30px]  object-cover rounded-[50%]"       src={userImage} alt="" />
         
        <div>
                <p className="text-sm font-bold">{username}</p>
            <p className="text-sm  text-neutral-400 font-bold">{userId}</p>
        </div>
     </div>

            <div>
              {
                followingPeoples?  <button onClick={()=>{followingHandler()
                }}    className=" text-blue-600 py-1 rounded-xl font-bold px-3 text-sm"> Following</button>:  <button onClick={()=>{
                    followingHandler(),alerting()
                }}    className="bg-blue-700 text-white py-1 rounded-xl font-bold px-3 text-sm"> Follow</button>
        
              }
         
            </div>
    
          </div>




<img   className="mt-3 w-[100%] h-[240px]  object-cover rounded-xl " src={postImage} alt="" />
<div className="flex justify-start gap-[20px] mt-3">

    <svg        xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"  viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg>


<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"viewBox="0 0 16 16">
  <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"/>
</svg>
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"  viewBox="0 0 16 16">
  <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5m-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/>
</svg>

             </div>
            <p className="text-sm font-semibold mt-2">   { caption}</p>
             
         </div>
    
        </>
    )
}
export default Home