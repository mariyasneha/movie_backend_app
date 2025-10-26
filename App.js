const express=require("express")
const cors=require("cors")
const mongoose=require("mongoose")

const app=express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.post("/add",(request,response)=>{
    response.json({"status":"successfully loaded"})
})

app.get("/viewall",(request,response)=>{
    response.json({"status":"successfully loaded"})
})



app.listen(4000,()=>{
    console.log("Server is running")
})