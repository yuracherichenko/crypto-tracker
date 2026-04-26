"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getCoins, searchCoins } from "@/lib/api"
import CoinCard from "@/components/CoinCard"
import CoinSkeleton from "@/components/CoinSkeleton"
import { Input } from "@/components/ui/input"
import MatrixBackground from "@/components/MatrixBackground"

export default function Home() {
  const [search, setSearch] = useState("")

  const { data, isLoading } = useQuery({
    queryKey: search ? ["search", search] : ["coins"],
    queryFn: () => search ? searchCoins(search) : getCoins(),
  })

  return (
      <main className="min-h-screen bg-zinc-950 px-4 py-8 relative">
        <MatrixBackground />
        <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-8">

          {/* Шапка */}
          <div className="text-center flex flex-col gap-2">
            <p className="text-green-400 text-sm tracking-widest uppercase font-mono">
              暗号資産 — CRYPTO TRACKER
            </p>
            <h1 className="text-5xl font-bold text-white drop-shadow-[0_0_20px_rgba(0,255,65,0.8)]">
              市場 Market
            </h1>
          </div>

          {/* Поиск */}
          <Input
              placeholder="Поиск монеты..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-zinc-900 border-zinc-700 text-white max-w-md mx-auto"
          />

          {/* Сетка монет */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {isLoading
                ? Array.from({ length: 12 }).map((_, i) => <CoinSkeleton key={i} />)
                : data?.map(coin => <CoinCard key={coin.id} coin={coin} />)
            }
          </div>

        </div>
      </main>
  )
}