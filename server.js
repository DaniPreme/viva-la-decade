const express = require("express")
const app = express()

app.use(express.json())
app.use(express.static(__dirname))

let users = []

let events = {
dinner:{capacity:60, attendees:[]},
atv:{capacity:30, attendees:[]},
mj:{capacity:50, attendees:[]},
comedy:{capacity:50, attendees:[]},
jouvert:{capacity:100, attendees:[]},
carnival:{capacity:100, attendees:[]}
}

app.post("/register",(req,res)=>{
users.push(req.body)
res.send({status:"registered"})
})

app.get("/join/:event",(req,res)=>{
let event = req.params.event

if(events[event].attendees.length >= events[event].capacity){
return res.send({status:"full"})
}

events[event].attendees.push("guest")
res.send({status:"joined"})
})

app.get("/admin",(req,res)=>{
res.send({
users,
events
})
})

app.listen(3000,()=>{
console.log("Server running on port 3000")
})