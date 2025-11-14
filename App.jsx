import { useState } from 'react'
import './App.css'
import ProjectForm from './Components/ProjectForm'
import { createdata, deletedata, getall } from './api'
import ProjectList from './Components/ProjectList'

function App() {

  const[details, setDetails] = useState([])

  const load = async () =>{
    const data = await getall()
    setDetails(Array.isArray(data) ? data.map(r => ({
      id:r.id,
      name:r.name,
      address:r.address
    })) : [])
    
  }


  const handleCreate = async (details) => {
    try{
      await createdata(details)
      await load()
    }
    catch(err){
      alert("failed to create")
    }
  }

  const handleDelete= async (id) => {
    await deletedata(id)
    await load()
  }
  

  return (
    <div>
      <h1>PROJECT MANAGEMENT SYSTEM</h1>

      <hr/>

      <ProjectForm 
      initial={{id:'',name:'',address:''}}
      onSubmit={handleCreate}
      />

      <button onClick={load}>SHOW DETAILS</button>

      {
        details.length>0 ? 
        <ProjectList 
        b={details}
        onDelete={handleDelete}
        /> : <p>NO DATA</p>
      }
    </div>
  )
}

export default App
