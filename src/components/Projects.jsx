import React from 'react'
const projects = [
  {
    id: 1,
    title: 'E-Commerce Website',
    desc: 'A full-featured e-commerce site with product listings, cart functionality, user authentication, and a responsive UI. Built to demonstrate real-world shopping flows and Firebase integration for auth and data storage.',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-lyYCf4rCnagGnH-l3xyBCJToSY3BM8pNA&s',
    stack: [
      { name: 'React', icon: '⚛️' },
      { name: 'Firebase', icon: '🔥' },
      { name: 'Tailwind CSS', icon: '🎨' },
      { name: 'Stripe', icon: '💳' }
    ],
  github: 'https://github.com/Bipin4961/Ecommerce',
    demo: '#'
  },
  {
    id: 2,
    title: 'Weather Forecasting App',
    desc: 'Interactive weather app that shows current conditions and short-term forecasts using a public weather API. Includes location search, icon-based conditions, and a clean responsive layout.',
    img: 'https://img.freepik.com/free-vector/flat-user-interface-concept-with-weather-widgets-web-elements-mobile-design_1284-45211.jpg?semt=ais_hybrid&w=740&q=80',
    stack: [
      { name: 'React', icon: '⚛️' },
      { name: 'OpenWeatherMap API', icon: '☁️' },
      { name: 'Tailwind CSS', icon: '🎨' }
    ],
    github: '#',
    demo: '#'
  }
]

export default function Projects() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-2">Projects</h2>
      <p className="text-sm text-gray-500 mb-6">Here is my showcase — selected projects demonstrating frontend and backend skills, responsive UI, and API integrations.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map(p => (
          <div
            key={p.id}
            className="bg-black/60 backdrop-blur-sm rounded-lg shadow-sm overflow-hidden border border-transparent hover:border-blue-300 transform transition duration-300 hover:-translate-y-2 hover:scale-105 hover:shadow-lg"
          >
            <img src={p.img} alt={p.title} className="w-full h-56 object-cover" loading="lazy" />
            <div className="p-4">
              <div className="text-sm text-gray-300 mb-1">Here is my showcase — {p.title}</div>
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-gray-300 mt-2">{p.desc}</p>

              {/* Tech stack badges */}
              <div className="mt-3 flex flex-wrap gap-2">
                {p.stack && p.stack.map(s => (
                  <span key={s.name} className="inline-flex items-center gap-2 bg-white/10 text-sm text-gray-100 px-2 py-1 rounded-full">
                    <span className="text-sm">{s.icon}</span>
                    <span className="font-medium">{s.name}</span>
                  </span>
                ))}
              </div>

              <div className="mt-4 flex gap-3">
                <a href={p.github} className="text-sm bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700">GitHub</a>
                <a href={p.demo} className="text-sm text-blue-300 border border-blue-300 px-3 py-2 rounded hover:bg-blue-300/10">Live Demo</a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
