"use client"

import axios from "axios";
import { useEffect, useState } from "react"
import toast from "react-hot-toast";
import { FaUserPlus,FaUser,FaUserTag } from "react-icons/fa6";

export default function Update(){
    const[firstname,setFirstname]=useState("")
    const[lastname,setLastname]=useState("");
    useEffect(()=>{
        axios.get("/api/student")
        .then((res)=>{
            setFirstname(res.data.firstname)
            setLastname(res.data.lastname)
        })
        .catch((err)=>{
            console.error(err)
        })
    })
    const handleupdate=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        axios.put("/api/student",{firstname,lastname})
        .then((res)=>{
            toast.success("student update successfully")
        })
        .catch((err)=>{
            console.error(err);
        })
    }
    return(
        <div>
             <div className="space-y-8">
                  {/* Form Section - Top */}
                  <div>
                    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FaUserPlus className="text-blue-600 text-xl" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">Update Student Information</h2>
                      </div>
                      
                      <form onSubmit={handleupdate} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                              <FaUser className="text-gray-500" />
                              First Name
                            </label>
                            <input 
                              type="text" 
                              name="firstname" 
                              value={firstname} 
                              onChange={(e)=>setFirstname(e.target.value)} 
                              required 
                              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-200 bg-gray-50/50"
                              placeholder="Enter first name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                              <FaUserTag className="text-gray-500" />
                              Last Name
                            </label>
                            <input 
                              type="text" 
                              name="lastname" 
                              value={lastname} 
                              onChange={(e)=>setLastname(e.target.value)} 
                              required 
                              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-200 bg-gray-50/50"
                              placeholder="Enter last name"
                            />
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <button 
                            type="submit" 
                            className="py-4 px-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-500/30 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                          >
                            <FaUserPlus className="text-lg" />
                            Update Student
                          </button>
                        </div>
                      </form>
                      </div>
                      </div>
                      </div>
                      </div>
    )
}