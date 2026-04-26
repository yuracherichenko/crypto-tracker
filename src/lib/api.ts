import { Coin, CoinDetail, ChartData } from "@/types"

const BASE_URL = "https://api.coingecko.com/api/v3"

export async function getCoins(page = 1): Promise<Coin[]> {
    const res = await fetch(
        `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=${page}&sparkline=false`
    )
    const data = await res.json()
    return data
}

export async function searchCoins(query: string): Promise<Coin[]> {
    const res = await fetch(
        `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false`
    )
    const data = await res.json()
    return data.filter((coin: Coin) =>
        coin.name.toLowerCase().includes(query.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(query.toLowerCase())
    )
}

export async function getCoinDetail(id: string): Promise<CoinDetail> {
    const res = await fetch(`${BASE_URL}/coins/${id}`)
    const data = await res.json()
    return data
}

export async function getCoinChart(id: string, days = 7): Promise<ChartData> {
    const res = await fetch(
        `${BASE_URL}/coins/${id}/market_chart?vs_currency=usd&days=${days}`
    )
    const data = await res.json()
    return data
}