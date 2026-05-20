//Import Link
import Link from "next/link"
// Import Navbar
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function About() {

    // Skills array
    const skills = [
        "React",
        "Next.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "Tailwind CSS",
        "Express.js",
        "Git & GitHub",
    ];

    return (

        <main className="min-h-screen bg-gray-950 text-white">

            {/* Navbar */}
            <Navbar />

            {/* Main Container */}
            <section className="max-w-6xl mx-auto px-6 py-20">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                    {/* Left Side - Image */}
                    <div className="flex justify-center">

                        <div className="relative">

                            {/* Glow Effect */}
                            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 rounded-full"></div>

                            {/* Profile Image */}
                            <Image
                                src="/profile1.png"
                                alt="Alex Kiprop"
                                width={350}
                                height={350}
                                className="rounded-3xl border border-gray-800 relative z-10 shadow-2xl"
                            />

                        </div>

                    </div>

                    {/* Right Side - Text */}
                    <div>

                        {/* Small Heading */}
                        <p className="text-blue-400 uppercase tracking-widest mb-3">
                            About Me
                        </p>

                        {/* Main Heading */}
                        <h1 className="text-5xl font-extrabold leading-tight mb-6">

                            Passionate Full-Stack Developer Building Modern Web Experiences

                        </h1>

                        {/* Description */}
                        <p className="text-gray-300 text-lg leading-8 mb-6">

                            I am a software developer focused on creating
                            beautiful, scalable, and high-performance web
                            applications using modern technologies like
                            React, Next.js, TypeScript, and Node.js.

                        </p>

                        <p className="text-gray-400 leading-8 mb-8">

                            I enjoy solving real-world problems,
                            building startup products, and crafting
                            smooth user experiences with clean code.

                        </p>

                        {/* Buttons */}
                        <div className="flex gap-4">

                            <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-2xl font-semibold">

                                Download CV

                            </button>

                            <button className="border border-gray-700 hover:border-blue-500 hover:text-blue-400 transition px-8 py-3 rounded-2xl font-semibold">
                                <Link href="/contact">
                                    Contact Me
                                </Link>


                            </button>

                        </div>

                    </div>

                </div>

                {/* Skills Section */}
                <div className="mt-28">

                    {/* Section Title */}
                    <h2 className="text-4xl font-bold mb-10">

                        Skills & Technologies

                    </h2>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

                        {skills.map((skill, index) => (

                            <div
                                key={index}
                                className="bg-gray-900 border border-gray-800 hover:border-blue-500 hover:-translate-y-2 transition duration-300 rounded-2xl p-6 text-center shadow-lg"
                            >

                                <p className="text-lg font-semibold">
                                    {skill}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

                {/* Experience Section */}
                <div className="mt-28">

                    <h2 className="text-4xl font-bold mb-10">

                        Experience

                    </h2>

                    <div className="space-y-8">

                        {/* Experience Card */}
                        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition">

                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">

                                <h3 className="text-2xl font-bold">
                                    Full-Stack Developer
                                </h3>

                                <span className="text-blue-400">
                                    2024 - Present
                                </span>

                            </div>

                            <p className="text-gray-300 leading-8">

                                Building scalable applications using
                                React, Next.js, Express.js, MongoDB,
                                and TypeScript while focusing on
                                performance and UI/UX.

                            </p>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}