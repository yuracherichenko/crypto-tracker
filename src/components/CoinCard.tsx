import { Coin } from "@/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"

interface Props {
    coin: Coin
}

export default function CoinCard({ coin }: Props) {
    const isPositive = coin.price_change_percentage_24h > 0

    return (
        <Link href={`/coin/${coin.id}`}>
            <Card className="bg-zinc-900 border-zinc-800 hover:border-cyan-500 transition-all duration-300 cursor-pointer p-4 flex flex-col gap-3">

                <div className="flex items-center gap-3">
                    <Image src={coin.image} alt={coin.name} width={40} height={40} />
                    <div>
                        <p className="text-white font-bold">{coin.name}</p>
                        <p className="text-zinc-500 text-sm uppercase">{coin.symbol}</p>
                    </div>
                </div>

                <div className="flex items-center justify-between">
                    <p className="text-cyan-400 font-bold text-lg">
                        ${coin.current_price.toLocaleString()}
                    </p>
                    <Badge className={isPositive ? "bg-green-500" : "bg-red-500"}>
                        {isPositive ? "+" : ""}{coin.price_change_percentage_24h.toFixed(2)}%
                    </Badge>
                </div>

                <p className="text-zinc-500 text-xs">
                    Капитализация: ${coin.market_cap.toLocaleString()}
                </p>

            </Card>
        </Link>
    )
}