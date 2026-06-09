"use client"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import axios from "axios"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import MoreLikeThis from "@/components/MoreLikeThis"
interface genresType {
  id: number
}
interface MoviedetailType {
  adult: boolean
  backdrop_path: string
  belongs_to_collection: null
  id: number
  title: string
  poster_path: string
  budget: number
  genres: genresType[]
  release_date: string
  vote_average: number
  vote_count: number
  overview: string
  tagline: string
}
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500"

//   console.log(router)
const BEARER_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWEzMGNhOGU0YjkxMjUyOTc3Y2ZmYTY3MjA0YzcxYSIsIm5iZiI6MTc3OTI2NjY0OS41ODA5OTk5LCJzdWIiOiI2YTBkNzQ1OTAwYWE5OTc3NzMwYzBjZmEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0._45evHDlOZguNWt82rgCjZmxqgTHpuXCQjvxXuYHpyY"

const Movie = () => {
  const [movie, setMovie] = useState<MoviedetailType>()
  const [showTrailer, setShowTrailer] = useState(false)
  const [trailerKey, setTrailerKey] = useState<string | null>(null)
  const params = useParams()
  const movieId = Array.isArray(params.id) ? params.id[0] : params.id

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
    if (!movieId) return

    axios
      .get(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, {
        headers: {
          Authorization: `Bearer ${BEARER_TOKEN}`,
        },
      })
      .then((response) => {
        setMovie(response.data)
      })
  }, [movieId])

  console.log(movie)

  return (
    <div>
      <div className="top-[191px] left-[180px] h-[524px] w-full">
        <div className="flex">
          <div className="justify-content space-between angle: 0 deg opacity: 1 padding-right spacing/3 h-[72] w-full text-black">
            <h1 className="font-sans text-4xl leading-10 font-bold tracking-tight">
              {movie?.title}
            </h1>
            <p>date:{movie?.release_date}</p>
          </div>
          <p className="flex h-[84] w-[93] flex-col">
            Rating
            <p className="flex flex-wrap">
              <Star fill="yellow" stroke="yellow" size={16} />{" "}
              {movie?.vote_average.toFixed(1)} /10
            </p>
            <p>{movie?.vote_count}</p>
          </p>
        </div>
        <div className="flex h-[528px] w-[1440px] gap-[10px]">
          <img
            src={`${IMAGE_BASE_URL}${movie?.backdrop_path}`}
            alt={movie?.title}
            height={600}
            width={502}
          />
          <div>
            <div className="relative">
              {" "}
              <img
                src={`${IMAGE_BASE_URL}${movie?.backdrop_path}`}
                alt={movie?.title}
                height={600}
                width={1340}
              />
              <Button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  const selectedId = movie?.id ?? Number(movieId)
                  if (selectedId) {
                    handleWatchTrailer(selectedId)
                  }
                }}
                className="absolute bottom-6 left-6 z-20 rounded bg-white px-4 py-2 text-black hover:bg-white/90"
              >
                ▶ Watch Trailer
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="gap-[5px]justify-content relative h-[271] w-full pt-[90px]">
        <p className="text-lg font-semibold">{movie?.tagline}</p>
        <p className="text-base">{movie?.overview}</p>
      </div>
      <div>
        <div className="mt-[-90px] mb-2 flex justify-between px-16">
          <h2 className="text-2xl font-bold">More Like This Movie</h2>
          <Button variant="outline" size="sm">
            See More
          </Button>
        </div>
        <MoreLikeThis movieId={movieId ?? ""} />
      </div>

      {showTrailer && trailerKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="relative aspect-video w-full max-w-4xl"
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

export default Movie
