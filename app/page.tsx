// Import components
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {

  return (

    <main className="min-h-screen bg-gray-950 text-white">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-6">

        {/* Profile Image */}
        <Image
          src="/profile1.png"
          alt="Profile"
          width={180}
          height={180}
          className="rounded-full border-4 border-blue-500 mb-6"
        />

        {/* Name */}
        <h1 className="text-5xl font-extrabold mb-4">
          Alex Kiprop
        </h1>

        {/* Role */}
        <p className="text-xl text-gray-300 max-w-2xl">
          Full-Stack Developer passionate about React,
          Next.js, TypeScript, and modern web applications.
        </p>

        {/* CTA */}
        <button className="mt-8 bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition">
          <Link href="/projects">
            View Projects
          </Link>


        </button>

      </section>

    </main>
  );
}