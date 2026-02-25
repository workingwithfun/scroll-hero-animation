import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Extra content for scroll */}
      <section className="h-screen bg-white text-black flex items-center justify-center">
        <h2 className="text-4xl font-bold">
          Scroll More Content
        </h2>
      </section>
    </main>
  );
}