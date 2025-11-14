import React, {useState, useEffect} from "react";

export default function ProjectForm({initial={id:"", name:'', address:''}, onSubmit, submitLabel='save'}){

    const [form,setForm] = useState(initial)

    useEffect(() => {setForm(initial)},[initial])

    const handleChange = (e) =>{
        const {name, value} = e.target
        setForm(prev => ({...prev, [name]:value}))
    }

    const submit = (e) =>{
        e.preventDefault()
        if(!form.id){
            alert("ID is mandatory")
            return;
        }

        onSubmit({
            id:form.id,
            name:form.name,
            address:form.address
        })
    }

    return(
        <form onSubmit={submit}>

            <div>
                <label>ID: </label>
                <input name="id" value={form.id} onChange={handleChange}/>
            </div>
             <div>
                <label>NAME: </label>
                <input name="name" value={form.name} onChange={handleChange}/>
            </div>
             <div>
                <label>address: </label>
                <input name="address" value={form.address} onChange={handleChange}/>
            </div>
            <div>
                <button type="submit" >{submitLabel}</button>
            </div>

        </form>
    )
}