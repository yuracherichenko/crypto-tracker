"use client"

import { use, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getCoinDetail, getCoinChart } from "@/lib/api"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import dynamic from "next/dynamic"

interface Props {
    params: Promise<{ id: string }>
}

export default function CoinPage({ params }: Props) {
    const { id } = use(params)

    const [days, setDays] = useState(7)

    const MatrixBackground = dynamic(() => import("@/components/MatrixBackground"), {
        ssr: false,
    })

    const { data: coin, isLoading } = useQuery({
        queryKey: ["coin", id],
        queryFn: () => getCoinDetail(id),
    })

    console.log("coin data:", coin)

    const { data: chart } = useQuery({
        queryKey: ["chart", id, days], // добавили days в ключ
        queryFn: () => getCoinChart(id, days), // передаём days
    })

    const chartData = chart?.prices.map(([timestamp, price]) => ({
        date: new Date(timestamp).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }),
        price: price.toFixed(2),
    }))

    if (isLoading) return (
        <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
            <p className="text-green-400 font-mono animate-pulse">読み込み中... Загрузка</p>
        </div>
    )

    if (!coin) return null

    const isPositive = coin.market_data?.price_change_percentage_24h > 0

    return (
        <main className="min-h-screen bg-zinc-950 px-4 py-8 relative">
            <MatrixBackground />
            <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-8">

                <Link href="/">
                    <Button variant="outline" className="border-zinc-700 text-zinc-300">
                        ← Назад
                    </Button>
                </Link>

                {/* Заголовок */}
                <div className="flex items-center gap-4">
                    <Image src={coin.image.large} alt={coin.name} width={64} height={64} />
                    <div>
                        <h1 className="text-3xl font-bold text-white">{coin.name}</h1>
                        <p className="text-zinc-500 uppercase font-mono">{coin.symbol}</p>
                    </div>
                    <Badge className={`ml-auto text-lg px-4 py-2 ${isPositive ? "bg-green-500" : "bg-red-500"}`}>
                        {isPositive ? "+" : ""}{coin.market_data?.price_change_percentage_24h?.toFixed(2)}%
                    </Badge>
                </div>


                {/* Цена */}
                <div className="flex gap-8">
                    <div>
                        <p className="text-zinc-500 text-sm font-mono">// Цена</p>
                        <p className="text-4xl font-bold text-green-400">
                            ${coin.market_data?.current_price?.usd?.toLocaleString()}
                        </p>
                    </div>
                    <div>
                        <p className="text-zinc-500 text-sm font-mono">// Макс 24ч</p>
                        <p className="text-xl text-white">${coin.market_data?.high_24h?.usd?.toLocaleString()}</p>
                    </div>
                    <div>
                        <p className="text-zinc-500 text-sm font-mono">// Мин 24ч</p>
                        <p className="text-xl text-white">${coin.market_data?.low_24h?.usd?.toLocaleString()}</p>
                    </div>
                </div>

                {/* Таймфрейм */}
                <div className="flex gap-2">
                    {[1, 7, 30, 90].map(d => (
                        <button
                            key={d}
                            onClick={() => setDays(d)}
                            className={`px-3 py-1 rounded font-mono text-sm transition-colors ${
                                days === d
                                    ? "bg-green-500 text-black"
                                    : "bg-zinc-800 text-zinc-400 hover:text-green-400"
                            }`}
                        >
                            {d}д
                        </button>
                    ))}
                </div>

                {/* График */}
                {chartData && (
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-zinc-500 text-sm font-mono mb-4">// График за {days} дней</p>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={chartData}>
                                <XAxis dataKey="date" stroke="#52525b" tick={{ fill: "#71717a", fontSize: 12 }} />
                                <YAxis stroke="#52525b" tick={{ fill: "#71717a", fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#18181b", border: "1px solid #3f3f46", color: "#fff" }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="price"
                                    stroke="#00ff41"
                                    strokeWidth={2}
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Капитализация */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-zinc-500 text-sm font-mono">// Капитализация</p>
                        <p className="text-white font-bold mt-1">${coin.market_data?.market_cap?.usd?.toLocaleString()}</p>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                        <p className="text-zinc-500 text-sm font-mono">// Объём 24ч</p>
                        <p className="text-white font-bold mt-1">${coin.market_data?.total_volume?.usd?.toLocaleString()}</p>
                    </div>
                </div>

            </div>
        </main>
    )
}