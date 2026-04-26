import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-zinc-950 px-4 py-8">
            <div className="max-w-3xl mx-auto flex flex-col gap-8">

                <Link href="/">
                    <Button variant="outline" className="border-zinc-700 text-zinc-300">
                        ← Назад
                    </Button>
                </Link>

                <div className="flex flex-col gap-2">
                    <p className="text-green-400 text-sm tracking-widest uppercase font-mono">
                        API ドキュメント
                    </p>
                    <h1 className="text-4xl font-bold text-white drop-shadow-[0_0_20px_rgba(0,255,65,0.8)]">
                        CoinGecko API
                    </h1>
                </div>

                <Card className="bg-zinc-900 border-zinc-800 p-6 flex flex-col gap-4">
                    <h2 className="text-green-400 font-mono text-lg"> Что такое CoinGecko?</h2>
                    <p className="text-zinc-300 leading-relaxed">
                        CoinGecko — крупнейший независимый агрегатор данных о криптовалютах.
                        Платформа отслеживает более 10 000 монет с более чем 700 бирж по всему миру
                        и предоставляет данные в реальном времени через открытый API.
                    </p>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800 p-6 flex flex-col gap-4">
                    <h2 className="text-green-400 font-mono text-lg"> Бесплатный доступ</h2>
                    <p className="text-zinc-300 leading-relaxed">
                        CoinGecko предоставляет бесплатный публичный API без регистрации и API ключа.
                        Это означает что любой разработчик может использовать его для своих проектов.
                    </p>
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <span className="text-green-400">✓</span>
                            <span className="text-zinc-300 text-sm">Без регистрации</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-green-400">✓</span>
                            <span className="text-zinc-300 text-sm">Без API ключа</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-green-400">✓</span>
                            <span className="text-zinc-300 text-sm">10 000+ монет</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-green-400">✓</span>
                            <span className="text-zinc-300 text-sm">700+ бирж</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-yellow-400">⚠</span>
                            <span className="text-zinc-300 text-sm">Лимит — 30 запросов в минуту</span>
                        </div>
                    </div>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800 p-6 flex flex-col gap-4">
                    <h2 className="text-green-400 font-mono text-lg">Эндпоинты которые мы используем</h2>
                    <div className="flex flex-col gap-3">
                        <div className="bg-zinc-950 rounded p-3 font-mono text-sm">
                            <p className="text-zinc-500">Список монет</p>
                            <p className="text-green-400">GET /coins/markets</p>
                        </div>
                        <div className="bg-zinc-950 rounded p-3 font-mono text-sm">
                            <p className="text-zinc-500">Детали монеты</p>
                            <p className="text-green-400">GET /coins/:id</p>
                        </div>
                        <div className="bg-zinc-950 rounded p-3 font-mono text-sm">
                            <p className="text-zinc-500">График цены</p>
                            <p className="text-green-400">GET /coins/:id/market_chart</p>
                        </div>
                    </div>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800 p-6 flex flex-col gap-4">
                    <h2 className="text-green-400 font-mono text-lg">Ссылки</h2>
                    <div className="flex gap-4">
                        <a
                        href="https://www.coingecko.com/api/documentation"
                        target="_blank"
                        className="text-cyan-400 hover:text-cyan-300 underline text-sm"
                        >
                        Документация CoinGecko →
                    </a>
                    <a
                    href="https://api.coingecko.com/api/v3/ping"
                    target="_blank"
                    className="text-cyan-400 hover:text-cyan-300 underline text-sm"
                    >
                    Проверить API →
                </a>
            </div>
        </Card>

</div>
</main>
)
}