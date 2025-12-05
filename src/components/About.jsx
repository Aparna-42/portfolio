import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">Learn More</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">About Me</h2>
        </div>

        <div className="flex justify-center">
          <div className="space-y-8 max-w-3xl w-full">
            <div className="border-l-4 border-indigo-500 pl-6 bg-linear-to-r from-indigo-50 to-transparent p-6 rounded-lg">
              <p className="text-gray-700 text-lg leading-relaxed font-medium">
                MCA student with a strong foundation in Python and a passion for
                building intuitive, visually appealing interfaces using HTML, CSS, and
                React. Skilled in enhancing interactivity with JavaScript and
                managing data with MySQL and SQL Server. Familiar with Git for
                version control and dedicated to writing clean, maintainable code.
                Also a passionate dancer, bringing creativity and discipline into
                problem-solving and development.


              </p>
            </div>

            <div className="bg-linear-to-r from-purple-50 to-indigo-50 p-6 rounded-lg border border-purple-200">
              <p className="text-gray-800 text-lg leading-relaxed">
                I specialize in front-end development with React and back-end APIs with Node.js. I'm committed to writing clean, maintainable code and staying current with industry best practices.
              </p>
            </div>

            <div className="space-y-3 bg-linear-to-br from-blue-50 to-cyan-50 p-6 rounded-lg border-l-4 border-indigo-500 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                Education
              </h3>

              <div className="mt-3">
                <h4 className="font-semibold text-gray-800">Master of Computer Applications (MCA)</h4>
                <p className="text-gray-700">Rajiv Gandhi Institute of Technology, Kottayam — APJ Abdul Kalam Technological University</p>
                <p className="text-gray-600 text-sm">Expected Graduation: 2026</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold text-gray-800">B.Sc. Computer Science</h4>
                <p className="text-gray-700"> Mahatma Gandhi Government Arts College, Mahe — University of Pondicherry</p>
                <p className="text-gray-600 text-sm">Year: [2021]</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold text-gray-800">Higher Secondary</h4>
                <p className="text-gray-700">GHSS Madappally</p>
                <p className="text-gray-600 text-sm">Year: [2021]</p>
              </div>

              <div className="mt-4">
                <h4 className="font-semibold text-gray-800">SSLC</h4>
                <p className="text-gray-700">GHSS Madappally</p>
                <p className="text-gray-600 text-sm">Year: [2019]</p>
              </div>
            </div>

            <div className="space-y-3 bg-linear-to-br from-pink-50 to-rose-50 p-6 rounded-lg border border-pink-200 shadow-md">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <span className="w-1 h-6 bg-pink-500 rounded-full"></span>
                Interests & Expertise
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  Full-Stack Web Development
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  API Design & Architecture
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  Cloud Technologies & DevOps
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-500 rounded-full"></span>
                  Performance Optimization
                </li>
              </ul>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
};

export default About;
