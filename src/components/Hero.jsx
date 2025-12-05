import React from 'react'

const Hero = () => {
  return (
    <section
      id="home"
      className="bg-linear-to-br from-indigo-50 via-white to-purple-50 text-gray-900 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-72 h-72 bg-indigo-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-purple-300 rounded-full blur-3xl"></div>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center min-h-screen relative z-10">
        <div className="mb-6 inline-block">
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-full">Welcome to my portfolio</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">Aparna Sunil T P</h1>
        <p className="text-xl md:text-2xl mb-4 text-gray-600 font-medium">
          MCA Student | Full-Stack Developer
        </p>

        <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-2xl leading-relaxed">
          Crafting beautiful and functional web experiences with React, Node.js, and modern technologies. Passionate about clean code and user-centric design.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition duration-300"
          >
            Get In Touch
          </button>
          <button
            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-indigo-600 text-indigo-600 font-bold py-3 px-8 rounded-full hover:bg-indigo-50 transition duration-300"
          >
            View My Work
          </button>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-8 text-gray-600 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📍</span>
            <span>Kerala, India</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">✉️</span>
            <span>aparnasunil42@email.com</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
