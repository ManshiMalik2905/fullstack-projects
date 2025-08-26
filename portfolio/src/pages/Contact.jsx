export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto text-center py-16">
      <h2 className="text-3xl font-bold mb-4">Contact Me</h2>
      <p className="text-gray-700 mb-6">
        Let’s connect! Feel free to reach out via email.
      </p>
      <a
        href="mailto:yourmail@example.com"
        className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-600"
      >
        Email Me
      </a>
    </section>
  );
}
