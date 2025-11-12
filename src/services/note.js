import axios from "axios";

const baseUrl = 'http://localhost:3001/api/notes/'

const getAll = () => {
    const request = axios.get(baseUrl)
    const nonExisting = {
        id: 1000,
        content: 'Esta nota no esta grabada en el servidor',
        important: true
    }
    return request.then(response => response.data.concat(nonExisting))
}

const create = (newObj) => {
    const request = axios.post(baseUrl, newObj)
    return request.then(response => response.data)
}

const update = (id, newObj) => {
    const request = axios.put(`${baseUrl}/${id}`, newObj)
    return request.then(response => response.data)
}

export default { getAll, create, update }