"use client"
import { Star } from "lucide-react"
import { Button } from "./ui/button"
import { useRouter } from "next/navigation"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel"
import axios from "axios"
import { useState, useEffect } from "react"
interface MovieType {
  id: number
  title: string
  description: string
  poster_path: string
  vote_average: number
}

const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWEzMGNhOGU0YjkxMjUyOTc3Y2ZmYTY3MjA0YzcxYSIsIm5iZiI6MTc3OTI2NjY0OS41ODA5OTk5LCJzdWIiOiI2YTBkNzQ1OTAwYWE5OTc3NzMwYzBjZmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._45evHDlOZguNWt82rgCjZmxqgTHpuXCQjvxXuYHpyY"

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

const FeatureMovies = () => {
  const router = useRouter()
  const [movies, setMovies] = useState<MovieType[]>([])
  const [showTrailer, setShowTrailer] = useState(false)
  const [trailerKey, setTrailerKey] = useState<string | null>(null)

  const handleWatchTrailer = async (movieId: number) => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
        {
          headers: {
            Authorization: `Bearer ${BEARER_TOKEN}`,
          },
        }
      )

      const videos = response.data.results || []
      const trailer =
        videos.find(
          (video: any) => video.type === "Trailer" && video.site === "YouTube"
        ) || videos.find((video: any) => video.site === "YouTube")

      if (trailer?.key) {
        setTrailerKey(trailer.key)
        setShowTrailer(true)
      } else {
        setTrailerKey(null)
        setShowTrailer(false)
        alert("Trailer not available for this movie.")
      }
    } catch (error) {
      console.error(error)
      alert("Unable to load trailer. Please try again.")
    }
  }

  useEffect(() => {
    axios
      .get("https://api.themoviedb.org/3/movie/now_playing", {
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
    <div className="mt-10 w-full">
      <Carousel className="w-full">
        <CarouselContent className="-ml-0">
          {movies.map((movie, index) => (
            <CarouselItem key={index} className="pl-0">
              <div className="relative h-[720px] w-full overflow-hidden rounded-lg">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${IMAGE_BASE_URL}${movie.poster_path}')`,
                  }}
                />
                <div
                  className="absolute inset-0 cursor-pointer"
                  onClick={() => router.push(`/${movie.id}`)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  <div className="absolute right-0 bottom-[158px] left-[140px] flex flex-col gap-4 p-4">
                    <p className="text-sm tracking-widest text-white/60 uppercase">
                      now playing
                    </p>
                    <h2 className="text-5xl font-bold text-white">
                      {movie.title}
                    </h2>

                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="text-lg font-semibold text-white">
                        {movie.vote_average}
                      </span>
                      <span className="text-sm text-white/50">/ 5.0</span>
                    </div>

                    <p className="max-w-xl text-sm leading-relaxed text-white/75">
                      {movie.description}
                    </p>
                    <div className="flex gap-3 pt-2">
                      <Button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleWatchTrailer(movie.id)
                        }}
                        className="rounded bg-white px-4 py-2 text-black hover:bg-white/90"
                      >
                        ▶ Watch Trailer
                      </Button>
                    </div>
                  </div>
                </div>
              </div>{" "}
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-4 bg-white text-black hover:bg-white/90" />
        <CarouselNext className="right-4 bg-white text-black hover:bg-white/90" />
      </Carousel>

      {showTrailer && trailerKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="relative aspect-video w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowTrailer(false)}
              className="absolute -top-10 right-0 text-xl font-bold text-white"
            >
              ✕ Хаах
            </button>

            <iframe
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
              title="Trailer"
              allow="autoplay; fullscreen"
              allowFullScreen
              className="h-full w-full rounded-lg"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default FeatureMovies
