"use client"
import { FaUserPlus, FaUsers, FaEdit, FaTrashAlt, FaIdBadge, FaUser, FaUserTag } from 'react-icons/fa';
import axios from "axios"
import { useState,useEffect } from "react"
import toast from "react-hot-toast"

export default function Create(){
    const[firstname,setFirstname]=useState("")
    const[lastname,setLastname]=useState("")
    const handlesubmit=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        axios.post("/api/student",{firstname,lastname})
        .then((res)=>{
            toast.success("student registered successfully");
        })
        .catch((err)=>{
            toast.error("Error registering student");
        })
        }
         const[data,setData]=useState([]);
    useEffect(()=>{
        axios.get("/api/student")
        .then((res)=>{
            setData(res.data);
        })
        .catch((err)=>{
            console.error(err);
        })
    },[])
   const handleDelete=(id:number)=>{
    axios.delete("/api/student",{data:{id}})
    .then((res)=>{
        toast.success("student deleted successfully");
        setData(data.filter((item:any)=>item.id!==id));
    })
    .catch((err)=>{
        console.error(err);
    })
   }
   
    return(

<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
  <div className="max-w-7xl mx-auto">
    {/* Header */}
    <div className="mb-10">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
        <FaUsers className="text-blue-600" />
        Student Management System
      </h1>
      <p className="text-gray-600">Add, update, and manage student records</p>
    </div>

    <div className="space-y-8">
      {/* Form Section - Top */}
      <div>
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FaUserPlus className="text-blue-600 text-xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">Register New Student</h2>
          </div>
          
          <form onSubmit={handlesubmit} className="space-y-6">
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
                Register Student
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Table Section - Bottom */}
      <div>
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-800 to-gray-900 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-700 rounded-lg">
                <FaUsers className="text-white text-xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Registered Students</h2>
                <p className="text-gray-300 text-sm mt-1">Total: {data.length} student{data.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <FaIdBadge className="text-gray-300" />
              <span className="text-gray-300 text-sm">Actions</span>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <FaIdBadge className="text-gray-500" />
                      ID
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <FaUser className="text-gray-500" />
                      First Name
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <FaUserTag className="text-gray-500" />
                      Last Name
                    </div>
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200">
                    <div className="flex items-center gap-2">
                      <FaEdit className="text-gray-500" />
                      Actions
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((item: any) => (
                  <tr 
                    key={item.id} 
                    className="hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-gray-50/50 transition-all duration-200 group"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0">
                          <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                            <FaIdBadge className="text-blue-600" />
                          </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900 font-mono">
                          {item.id}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <FaUser className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                        <span className="text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                          {item.firstname}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <FaUserTag className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                        <span className="text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors">
                          {item.lastname}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          className="px-4 py-2 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 rounded-lg transition-all duration-200 flex items-center gap-2 group/btn"
                        >
                          <FaEdit className="group-hover/btn:scale-110 transition-transform" />
                          <span className="font-medium">Update</span>
                        </button>
                        <button onClick={() => handleDelete(item.id)} className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-all duration-200 flex items-center gap-2 group/btn">
                          <FaTrashAlt className="group-hover/btn:scale-110 transition-transform" />
                          <span className="font-medium">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {data.length === 0 && (
              <div className="text-center py-16 px-4">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                  <FaUsers className="text-gray-400 text-3xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No students found</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  Start by registering your first student using the form above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
    );
}
