import { useState } from "react"
import { Button } from "@/components/ui/button"
import axios from "axios"
import { useSearchParams } from "next/navigation"
import { useEffect } from "react"

export const Genres = () => {
  const [genres, setGenres] = useState<any[]>([])
useEffect(() => {
    const getGenres = async () => {
        try { const response = await axios.get}}}}
            

export default Genres
