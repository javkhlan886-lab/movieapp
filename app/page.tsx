"use client"
import FeatureMovies from "@/components/FeatureMovies"
import MovieCardProps from "@/components/MovieCardProps"
import MovieCaPopular from "@/components/Popular"
import SearchMovie from "@/components/SearchMovie"
export default function Page() {
  return (
    <div className="flex w-[1440px] flex-col items-center gap-10 border-b border-gray-800 bg-white/85 py-10">
      <div>
        <SearchMovie />
        <FeatureMovies />
        <MovieCardProps />
        <MovieCaPopular />
      </div>
    </div>
  )
}
