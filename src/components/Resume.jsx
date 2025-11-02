import React from 'react'
import resumePdf from '../assets/images/Bipin_Yadav_Resume1.pdf'

export default function Resume() {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-2xl font-semibold mb-4">Resume</h2>
      <p className="text-gray-600 mb-4">Click below to download my latest resume.</p>
      {/* show only the top half of the resume preview */}
      <div className="mx-auto rounded overflow-hidden w-full max-w-md shadow">
        <div className="h-40 overflow-hidden">
          <a href={resumePdf} download aria-label="Download resume">
            <img
              src="https://marketplace.canva.com/EAFzfwx_Qik/4/0/1131w/canva-blue-simple-professional-cv-resume-T9RPR4DPdiw.jpg"
              alt="Resume preview (top half)"
              className="w-full h-80 object-cover"
              loading="lazy"
            />
          </a>
        </div>
      </div>
      <div className="mt-4">
        <a href={resumePdf} download className="inline-block bg-blue-600 text-white px-5 py-3 rounded">Download Resume</a>
      </div>
    </div>
  )
}
