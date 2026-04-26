import Link from "next/link"

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 mt-auto py-6 px-4">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                    <p className="text-green-400 font-mono text-sm">市場 Market</p>
                    <p className="text-zinc-500 text-xs mt-1">暗号資産トラッカー — Крипто трекер</p>
                </div>

                <nav className="flex gap-6">
                    <Link href="/" className="text-zinc-400 hover:text-green-400 text-sm transition-colors">
                        Рынок
                    </Link>
                    <Link href="/about" className="text-zinc-400 hover:text-green-400 text-sm transition-colors">
                        Об API
                    </Link>
                </nav>

                <p className="text-zinc-600 text-xs">
                    Данные: CoinGecko API
                </p>
            </div>
        </footer>
    )
}