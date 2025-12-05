import React from 'react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'HOSPITAL MANAGEMENT SYSTEM',
      description:
        'A comprehensive web application for managing hospital operations, including patient records, appointments, billing, and staff management.',
      image: 'https://via.placeholder.com/400x250',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
      link: '#',
    },
    {
      id: 2,
      title: 'Part-Time job portal for students',
      description: 'platform connecting students with part-time job opportunities. Features include job listings, application tracking, and employer-student communication.',
      image: 'https://via.placeholder.com/400x250',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Express.js', 'Socket.io'],
      link: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Featured Projects</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300 transform hover:-translate-y-2 border-t-4 border-linear-to-r from-indigo-500 to-purple-500"
            >
              <div className="h-48 bg-linear-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="bg-indigo-100 text-indigo-800 text-sm px-3 py-1 rounded-full font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={project.link}
                  className="inline-block bg-linear-to-r from-indigo-600 to-purple-600 text-white py-2 px-6 rounded-full hover:shadow-lg transition duration-300 font-semibold"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
