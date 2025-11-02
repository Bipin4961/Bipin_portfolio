import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    // Open user's mail client with prefilled email (mailto)
    const to = 'by6285072@gmail.com'
    const subject = `Contact from ${form.name || 'Website Visitor'}`
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0A%0D%0A${form.message}`
    const mailto = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`
    window.location.href = mailto
    // reset form
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold mb-2">Get in touch</h2>
      <p className="text-gray-300 mb-6">I’m open to work, freelance projects, and collaborations — send me a message.</p>
  <form onSubmit={handleSubmit} className="space-y-4 bg-black/60 backdrop-blur-sm p-6 rounded shadow-sm border border-transparent hover:border-blue-300">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2 bg-white/5 text-gray-100 border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} className="mt-1 block w-full border rounded px-3 py-2 bg-white/5 text-gray-100 border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>
        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} rows="5" className="mt-1 block w-full border rounded px-3 py-2 bg-white/5 text-gray-100 border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
        </div>
        <div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Send Message</button>
        </div>
      </form>
    </div>
  )
}
