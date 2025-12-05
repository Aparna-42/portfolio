import React from 'react';

const Skills = () => {
  const skillsCategories = [
    {
      category: 'Frontend',
      skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML/CSS', 'Vite', 'TypeScript'],
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'PostgreSQL', 'Python'],
    },
    {
      category: 'Tools & Platforms',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'Linux'],
    },
    {
      category: 'Other',
      skills: ['Web Design', 'Responsive Design', 'System Design', 'Agile', 'Problem Solving'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-gray-50 to-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-4 py-2 rounded-full inline-block mb-4">Technical Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Skills & Technologies</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillsCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl hover:scale-105 transition duration-300 border-b-4 border-transparent hover:border-b-indigo-500"
            >
              <h3 className="text-xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">{category.category}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-gray-700 hover:text-indigo-600 transition duration-300"
                  >
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Proficiency Section */}
        <div className="mt-16 bg-linear-to-br from-white to-indigo-50 rounded-lg shadow-lg p-8 border border-indigo-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Proficiency Levels</h3>
          <div className="space-y-6">
            {[
              { name: 'React & JavaScript', level: 88 },
              { name: 'Node.js & Backend', level: 82 },
              { name: 'Tailwind CSS', level: 92 },
              { name: 'Database Design', level: 78 },
            ].map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-700">{skill.name}</span>
                  <span className="bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-linear-to-r from-indigo-600 to-purple-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
