import Link from "next/link";
export default function Header() {
    return (
        <header className="flex justify-between items-center bg-white h-25 border-b-10 border-stone-400">
            <Link className= " text-stone-500 text-4xl font-bold p-4" href="/">
                CS391 | MP-5 URL Shortener
            </Link>
        </header>
    );
}