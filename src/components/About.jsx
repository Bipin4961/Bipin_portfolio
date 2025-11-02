import React from 'react'

export default function About() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">About</h2>
      <p className="mb-4 text-sm text-gray-300">Crafting clean, maintainable web experiences and building responsive, user-first interfaces.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-black/60 backdrop-blur-sm rounded-lg shadow hover:shadow-lg transition border border-transparent hover:border-blue-300">
          <h3 className="font-semibold text-xl text-white">Education</h3>
          <p className="mt-2 text-white font-medium">Bipin Yadav</p>
          <p className="mt-1 text-gray-300">B.Tech, Computer Science & Engineering — Jain University</p>
          <p className="mt-1 text-gray-300">2022 — 2026</p>
          <ul className="mt-3 list-disc list-inside text-gray-300">
            <li>Relevant coursework: Data Structures & Algorithms, Web Development, Databases, Operating Systems</li>
            <li>Campus activities: Coding Club lead, Web Dev Society contributor, hackathon participant</li>
            <li>Key projects: Fullstack e-commerce demo (React + Firebase), Weather forecasting app (API integration)</li>
            <li>Skills gained: component-driven UI, responsive layouts, client-side state management, REST API consumption</li>
          </ul>
          <p className="mt-3 text-gray-300">Additional notes: actively learning backend development patterns and deployment workflows; working towards freelance projects to build production-ready applications.</p>
        </div>
        <div className="p-6 bg-black/60 backdrop-blur-sm rounded-lg shadow hover:shadow-lg transition border border-transparent hover:border-blue-300">
          <h3 className="font-semibold text-xl text-white">Internship — RKM The Web Builder</h3>
          <p className="mt-2 text-gray-300">Role: Full‑stack Web Development Intern</p>
          <p className="mt-2 text-gray-300">Duration: June — July 2024</p>
          <p className="mt-3 text-gray-300">Description: Contributed to building responsive, accessible UI components using React and Tailwind CSS. Implemented client-server integration using REST APIs and helped optimize bundle size and load time for production builds.</p>
          <ul className="mt-3 list-disc list-inside text-gray-300">
            <li>Built reusable components and implemented feature-driven UI updates.</li>
            <li>Integrated third-party APIs and handled authentication flows.</li>
            <li>Participated in code reviews, sprint planning, and deployment to staging.</li>
            <li>Tools used: React, Node/Express, Git, Firebase, Postman, Vite</li>
          </ul>
          <p className="mt-3 text-gray-300">Outcome: shipped multiple UI improvements, reduced page load by optimizing images and code-splitting, and improved developer workflow with standardized component patterns.</p>
        </div>
      </div>
    </div>
  )
}
