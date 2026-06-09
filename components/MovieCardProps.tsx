"use client"
import Image from "next/image"
import { Card, CardContent, CardDescription } from "./ui/card"
import { Star } from "lucide-react"
import axios from "axios"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { push } from "node:stream/iter"

interface MovieType {
  id: number
  title: string
  poster_path: string
  vote_average: number
  vote_count: number
}

const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWEzMGNhOGU0YjkxMjUyOTc3Y2ZmYTY3MjA0YzcxYSIsIm5iZiI6MTc3OTI2NjY0OS41ODA5OTk5LCJzdWIiOiI2YTBkNzQ1OTAwYWE5OTc3NzMwYzBjZmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._45evHDlOZguNWt82rgCjZmxqgTHpuXCQjvxXuYHpyY"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

const MovieCard = () => {
  const [movies, setMovies] = useState<MovieType[]>([])
  const router = useRouter()

  const Pushtoseemorepage = () => {
    router.push("/Upcoming")
  }

  useEffect(() => {
    axios
      .get("https://api.themoviedb.org/3/movie/upcoming", {
        headers: {
          Authorization: `Bearer ${BEARER_TOKEN}`,
        },
      })
      .then((response) => {
        const results: MovieType[] = response.data.results
        const unique = results.filter(
          (movie, index, self) =>
            self.findIndex((m) => m.id === movie.id) === index
        )
        setMovies(unique)
      })
  }, [])

  return (
    <div>
      <div className="mt-5 mb-4 flex items-center justify-between px-16">
        <h2 className="text-2xl font-bold">Up coming</h2>
        <Button
          onClick={Pushtoseemorepage}
          variant="outline"
          size="sm"
          className="mt-[5px]"
        >
          See More
        </Button>
      </div>
      <div className="mt-10 grid grid-cols-5 gap-6 px-16">
        {movies.map((movie) => (
          <Card key={movie.id} className="border-none bg-[#F4F4F5] px-0 py-0">
            <Link href={`/${movie.id}`}>
              <CardContent className="px-0 py-0">
                <Image
                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.title}
                  width={250}
                  height={340}
                  className="w-full rounded-t-md object-cover"
                />
                <div className="mt-2 p-2 text-black">
                  <p className="flex items-center gap-1">
                    <Star fill="yellow" stroke="yellow" size={16} />
                    <span className="ml-1 text-sm font-medium">
                      {movie.vote_average.toFixed(1)}
                    </span>
                    /10
                  </p>
                  <p className="truncate text-lg font-bold">{movie.title}</p>
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default MovieCard
