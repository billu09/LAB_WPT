const mysql = require('mysql2')
const express = require('express')
const cors = require('cors')

const portNo = 8888

const app = express()
app.use(express.json())
app.use(cors())

const db = mysql.createConnection({
    host : 'localhost',
    user: 'root',
    password: 'K@nik01yadav',
    database : 'project_app'
})

db.connect(err=> {(err==null) ? console.log("connected") : console.log("failed")})

app.get("/project", (req,res) => {
    db.query("select * from project", (err,rows) => {
        if(err){
            throw err
        }
        else{
            res.json(rows)
        }
    })
})

app.post("/project", (req,res) => {
    const  {id,name,address} = req.body
    db.query("insert into project( id,name,address) values(?,?,?)",[id,name,address],(err) => {
        if(err){
            throw err
        }
        else{
            res.json({message : "inserted"})
        }
    })
})

app.delete("/project/:id",(req,res) =>{
    const {id} = req.params
    db.query("delete from project where id =?",[id], (err) => {
        if(err){
            throw err
        }
        else{
            res.json({message : "deleted"})
        }
    })
})

app.listen(8888, () => {
    console.log(`listening at port, ${portNo}`)
})
