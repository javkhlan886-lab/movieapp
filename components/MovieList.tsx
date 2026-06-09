import axios from "axios"

const data = axios.get("/api/movies").then((res) => res.data)
