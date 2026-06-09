"use client"

import SearchMovie from "@/components/SearchMovie"
import { Search } from "lucide-react"
import { useSearchParams } from "next/navigation"

const SearchPage = () => {
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""

  // search/movie?query=${searchQuery}&language=en-US&page=${page}
  return <div className="flex flex-col gap-4">{searchQuery}</div>
}

export default SearchPage
