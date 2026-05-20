"use client";

// Import Link
import Link from "next/link";

// Navbar component
export default function Navbar() {

    return (

        <nav className="bg-gray-950 text-white px-8 py-5 flex items-center justify-between border-b border-gray-800">

            {/* Logo */}
            <h1 className="text-2xl font-bold text-blue-500">
                Alex.dev
            </h1>

            {/* Navigation Links */}
            <div className="flex gap-6 text-lg">

                <Link href="/" className="hover:text-blue-400">
                    Home
                </Link>

                <Link href="/about" className="hover:text-blue-400">
                    About
                </Link>

                <Link href="/projects" className="hover:text-blue-400">
                    Projects
                </Link>

                <Link href="/contact" className="hover:text-blue-400">
                    Contact
                </Link>

            </div>

        </nav>
    );
}