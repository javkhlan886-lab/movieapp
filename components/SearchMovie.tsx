"use client"

import { Button } from "@/components/ui/button"
import axios from "axios"
import { useState, useEffect, FormEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { SearchParamsContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime"
import Link from "next/link"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Star } from "lucide-react"
import genre from "@/app/genre/[id]/page"
import { Card, CardContent } from "./ui/card"
import img from "next/image"

interface SearchType {
  adult: boolean
  backdrop_path: string
  belongs_to_collection: null
  id: number
  title: string
  poster_path: string
  budget: number
  release_date: string
  vote_average: number
  vote_count: number
  overview: string
  tagline: string
}
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

const Search = () => {
  const [genres, setGenres] = useState<any[]>([])
  const BEARER_TOKEN =
    "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWEzMGNhOGU0YjkxMjUyOTc3Y2ZmYTY3MjA0YzcxYSIsIm5iZiI6MTc3OTI2NjY0OS41ODA5OTk5LCJzdWIiOiI2YTBkNzQ1OTAwYWE5OTc3NzMwYzBjZmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._45evHDlOZguNWt82rgCjZmxqgTHpuXCQjvxXuYHpyY"

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const searchQuery = searchParams.get("search") || ""
  const [query, setQuery] = useState(searchQuery)
  const [movies, setMovies] = useState<SearchType[]>([])

  const handleGenreClick = async (genreId: number) => {
    setSelectedGenreId(genreId)
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}&language=en-US&page=1`,
        {
          headers: {
            Authorization: `Bearer ${BEARER_TOKEN}`,
          },
        }
      )
      setGenreMovies(response.data.results || [])
    } catch (error) {
      console.error("Error fetching genre movies:", error)
    }
  }

  useEffect(() => {
    const getGenres = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/genre/movie//list?language=en`,
          {
            headers: {
              Authorization: `Bearer ${BEARER_TOKEN}`,
              "Content-Type": "application/json",
            },
          }
        )
        setGenres(response.data.genres)
      } catch (error) {
        console.error("Error fetching genres:", error)
      }
    }

    getGenres()
    if (!searchQuery) {
      setMovies([])
      return
    }

    axios
      .get(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          searchQuery
        )}&language=en-US&page=1`,
        {
          headers: {
            Authorization: `Bearer ${BEARER_TOKEN}`,
          },
        }
      )
      .then((response) => {
        setMovies(response.data.results || [])
      })
      .catch(() => {
        setMovies([])
      })
  }, [searchQuery])

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const searchString = query.trim()
      ? `?search=${encodeURIComponent(query.trim())}`
      : ""
    router.push(`${pathname}${searchString}`)
  }
  const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null)
  const [genreMovies, setGenreMovies] = useState<SearchType[]>([])

  return (
    <div>
      <div className="relative mt-5 flex h-[59px] w-[880px] grid-cols-2 items-center justify-between sm:grid-cols-3 md:grid-cols-4">
        <a className="px-6 text-lg font-bold" style={{ color: "#4338CA" }}>
          <Link href="/page">Movie Z</Link>
        </a>
        <div className="flex items-center gap-4">
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Genre <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <ul className="list-inside list-disc">
                    {genres?.map((genre) => (
                      <div key={genre.id}>
                        <Link href={`/genre/${genre.id}`}>
                          {" "}
                          {/* ✅ шууд хуудас руу орно */}
                          <div className="flex cursor-pointer items-center px-3 py-2 hover:bg-gray-100">
                            <span>{genre.name}</span>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </ul>
                  {/* Search result эсвэл Genre movies */}
                  {(movies.length > 0 || genreMovies.length > 0) && (
                    <div className="mt-10 grid grid-cols-5 gap-6 px-16">
                      {(movies.length > 0 ? movies : genreMovies).map(
                        (movie) => (
                          <Card
                            key={movie.id}
                            className="border-none bg-[#F4F4F5] px-0 py-0"
                          >
                            <Link href={`/${movie.id}`}>
                              <CardContent className="px-0 py-0">
                                <img
                                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                                  alt={movie.title}
                                  className="w-full rounded-t-md object-cover"
                                  onError={(e) => {
                                    e.currentTarget.src = "/placeholder.jpg"
                                  }}
                                />
                                <div className="mt-2 p-2 text-black">
                                  <p className="flex items-center gap-1">
                                    <Star
                                      fill="yellow"
                                      stroke="yellow"
                                      size={16}
                                    />
                                    <span className="ml-1 text-sm font-medium">
                                      {movie.vote_average.toFixed(1)}
                                    </span>
                                    /10
                                  </p>
                                  <p className="truncate text-lg font-bold">
                                    {movie.title}
                                  </p>
                                </div>
                              </CardContent>
                            </Link>
                          </Card>
                        )
                      )}
                    </div>
                  )}
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="text"
              placeholder="Search..."
              className="rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <Button type="submit">Search</Button>
          </form>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {movies.length === 0 ? (
          <p className="text-sm text-gray-500">No results yet.</p>
        ) : (
          movies.map((movie) => (
            <div
              key={movie.id}
              className="gap-10 rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              {searchQuery}
              {movie.title}
              {movie.backdrop_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                  alt={movie.title}
                  className="h-24 w-auto rounded-md object-cover"
                />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Search
