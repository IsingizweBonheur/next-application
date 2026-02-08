import {db} from "@/lib/dt"
import { NextResponse } from "next/server"
// INSERT NEW STUDENT
export function POST(req:Request){
    return req.json()
    .then((body)=>{
        const{firstname,lastname}=body
         return db.query("INSERT INTO student(firstname,lastname)VALUES(?,?)",[firstname,lastname])
        .then(()=>{
            return NextResponse.json({msg:"Student Registered Successfully"})
         })
         .catch((err)=>NextResponse.json({msg:"Error registering student"}))
    })
   
}
// RETREIVE STUDENT INFO
export function GET(){
    return db.query("SELECT * FROM student")
    .then(([rows])=>{
        return NextResponse.json(rows)
    })
    .catch((error)=>NextResponse.json(error))
}
// DELETE STUDENT
export function DELETE(req:Request){
    return req.json()
    .then((body)=>{
        const{id}=body
        return db.query("DELETE FROM student WHERE id=?",[id])
        .then(()=>{
            return NextResponse.json({msg:"Student deleted successfully"})
        })
        .catch((err)=>NextResponse.json({msg:"Error deleting student"}))
    })
}
// UPDATE EXISTING DATA
export function PUT(req:Response){
    return req.json()
    .then((body)=>{
        const{id,firstname,lastname}=body;
        return db.query("UPDATE student SET firstname=?,lastname=? WHERE id=?",[firstname,lastname,id])
    })
    .then(()=>{
        return NextResponse.json({msg:"Student updated successfully"})
    })
    .catch((err)=>{
        return NextResponse.json({msg:"Error updating student"})
    })
}