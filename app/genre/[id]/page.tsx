"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { useParams } from "next/navigation"
import { Star } from "lucide-react"

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"
const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWEzMGNhOGU0YjkxMjUyOTc3Y2ZmYTY3MjA0YzcxYSIsIm5iZiI6MTc3OTI2NjY0OS41ODA5OTk5LCJzdWIiOiI2YTBkNzQ1OTAwYWE5OTc3NzMwYzBjZmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._45evHDlOZguNWt82rgCjZmxqgTHpuXCQjvxXuYHpyY"
interface genre {
  id: number
  name: string
  poster_path: string
  vote_average: number
  title: string
}

export default function GenrePage() {
  const params = useParams()
  const genreparam = params?.id
  const [movies, setMovies] = useState<genre[]>([])

  useEffect(() => {
    if (!genreparam) return

    axios
      .get(
        `https://api.themoviedb.org/3/discover/movie?language=en-US&with_genres=${genreparam}&page=1`,
        {
          headers: { Authorization: `Bearer ${BEARER_TOKEN}` },
        }
      )
      .then((res) => setMovies(res.data.results || []))
  }, [genreparam])

  return (
    <div className="px-16 py-10">
      <h1 className="mb-6 text-2xl font-bold">
        <Link href="/FeatureMovies">Movies</Link>
      </h1>
      <div className="flex grid grid-cols-5 gap-3">
        {movies.map((genre) => (
          <Card key={genre.id} className="border-none bg-[#F4F4F5]">
            <img
              src={`${IMAGE_BASE_URL}${genre.poster_path}`}
              alt={genre.title}
              className="w-full rounded-t-md object-cover"
              width={250}
              height={340}
            />
            <p className="flex items-center gap-1">
              <Star fill="yellow" stroke="yellow" size={16} />
              <span className="ml-1 text-sm font-medium">
                {genre.vote_average.toFixed(1)}
              </span>
              /10
            </p>

            <Link href={`/${genre.id}`}>
              <CardContent className="px-0 py-0">
                <div className="mt-2 p-2">
                  <h1 className="flex flex-col items-center justify-center font-bold">
                    {genre.title}
                  </h1>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}
