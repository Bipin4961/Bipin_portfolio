import React from 'react'

export default function Education() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Education & Internship</h2>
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
            <li>Skills: React, JavaScript (ES6+), Tailwind CSS, Git, REST APIs</li>
          </ul>
          <p className="mt-3 text-gray-300">Notes: pursuing additional coursework in backend development and cloud deployment; actively building production-ready demos.</p>
        </div>
        <div className="p-6 bg-black/60 backdrop-blur-sm rounded-lg shadow hover:shadow-lg transition border border-transparent hover:border-blue-300">
          <h3 className="font-semibold text-xl text-white">Internship — RKM The Web Builder</h3>
          <p className="mt-2 text-gray-300">Role: Full‑stack Web Development Intern</p>
          <p className="mt-2 text-gray-300">Duration: June — July 2024</p>
          <p className="mt-3 text-gray-300">Description: Worked on full‑stack features including responsive frontends and lightweight backend endpoints. Focused on rapid iteration and producing maintainable, testable code.</p>
          <ul className="mt-3 list-disc list-inside text-gray-300">
            <li>Developed reusable React components and integrated REST APIs.</li>
            <li>Improved app performance through image optimization and code-splitting.</li>
            <li>Collaborated with designers and participated in sprint planning.</li>
            <li>Tech stack: React, Node/Express, Firebase, Postman, Git</li>
          </ul>
          <p className="mt-3 text-gray-300">Outcome: delivered UI improvements to staging, contributed to release-ready features, and documented component patterns for future development.</p>
        </div>
      </div>
    </div>
  )
}
