export default function Projects() {
  return (
    <section className="max-w-5xl mx-auto py-16">
      <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-lg p-4">
          <img src="https://via.placeholder.com/300" alt="Project 1" className="rounded" />
          <h3 className="text-xl font-semibold mt-3">Project One</h3>
          <p className="text-gray-600">Description of your project.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4">
          <img src="https://via.placeholder.com/300" alt="Project 2" className="rounded" />
          <h3 className="text-xl font-semibold mt-3">Project Two</h3>
          <p className="text-gray-600">Description of your project.</p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-4">
          <img src="https://via.placeholder.com/300" alt="Project 3" className="rounded" />
          <h3 className="text-xl font-semibold mt-3">Project Three</h3>
          <p className="text-gray-600">Description of your project.</p>
        </div>
      </div>
    </section>
  );
}
