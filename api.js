import axios from 'axios'

const url = 'http://localhost:8888'

export const getall = () => axios.get(`${url}/project`).then(r => r.data)

export const createdata = (proj) => {
    const payload ={
        id:proj.id,
        name:proj.name,
        address:proj.address
    }
    return axios.post(`${url}/project`,payload).then(r => r.data)
}

export const deletedata = (id) =>{
    return axios.delete(`${url}/project/${id}`).then(r => r.data)
}