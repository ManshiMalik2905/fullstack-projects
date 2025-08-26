import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">Hi, I’m Manshi Malik 👋</h1>
      <p className="text-lg text-gray-700 mb-6">
        BCA Student | Digital Marketer | Aspiring Web Developer
      </p>
      <Link
        to="/projects"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-600"
      >
        View My Work
      </Link>
    </section>
  );
}
