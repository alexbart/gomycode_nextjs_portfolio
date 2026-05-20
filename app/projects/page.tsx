// Import Navbar
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Projects() {

    return (

        <main className="min-h-screen bg-gray-950 text-white">

            <Navbar />

            <section className="max-w-6xl mx-auto py-20 px-6">

                <h1 className="text-5xl font-bold mb-10">
                    Projects
                </h1>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Project Card */}
                    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg">

                        <Image
                            src="/project1.png"
                            alt="Project"
                            width={600}
                            height={400}
                            className="w-full"
                        />

                        <div className="p-6">

                            <h2 className="text-2xl font-bold mb-3">
                                Movie App
                            </h2>

                            <p className="text-gray-300">
                                A movie discovery app built with React,
                                Tailwind, and routing.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    );
}