import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <main>
      <Header />
      <section className="container mx-auto py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">About Me</h1>
        <p className="text-lg max-w-2xl mx-auto">
          I am a full-stack developer with experience in Next.js, React, and
          Tailwind CSS. I love building user-friendly and responsive websites.
        </p>
      </section>
      <Footer />
    </main>
  );
}
