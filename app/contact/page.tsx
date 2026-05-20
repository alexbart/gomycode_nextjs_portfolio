// Import Navbar
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function Contact() {

    return (

        <main className="min-h-screen bg-gray-950 text-white">

            <Navbar />

            <section className="max-w-3xl mx-auto py-20 px-6">

                <h1 className="text-5xl font-bold mb-8">
                    <Link href="/contact" className="hover:text-blue-400">
                        Contact Me
                    </Link>

                </h1>

                {/* Contact Form */}
                <form className="space-y-6">

                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 outline-none"
                    />

                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 outline-none"
                    />

                    <textarea
                        placeholder="Your Message"
                        rows={6}
                        className="w-full p-4 rounded-xl bg-gray-900 border border-gray-700 outline-none"
                    />

                    <button
                        className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition"
                    >

                        Send Message

                    </button>

                </form>

            </section>

        </main>
    );
}