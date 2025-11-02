import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Projects from './components/Projects'
import Education from './components/Education'
import About from './components/About'
import Resume from './components/Resume'
import Contact from './components/Contact'

export default function App() {
  return (
  <div className="min-h-screen bg-transparent text-white relative">
      <div className="pointer-events-none absolute inset-0 bg-dynamic -z-10" />
      <Navbar />
      <main className="container mx-auto px-4">
        <section id="home" className="py-16">
          <Home />
        </section>
        <section id="projects" className="py-16 border-t">
          <Projects />
        </section>
        <section id="about" className="py-16 border-t">
          <About />
        </section>
        <section id="resume" className="py-16 border-t">
          <Resume />
        </section>
        <section id="contact" className="py-16 border-t">
          <Contact />
        </section>
      </main>
  <footer className="border-t bg-gray-900 py-10 mt-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-xl font-semibold">Let’s Talk</h3>
            <p className="text-sm text-gray-300 mt-2">We’re here to connect, collaborate, and create meaningful conversations.</p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <a href="https://github.com/Bipin4961" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 text-white" aria-label="GitHub">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.13 3.32 9.48 7.94 11.01.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.23.7-3.91-1.56-3.91-1.56-.53-1.36-1.3-1.72-1.3-1.72-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.04 1.78 2.72 1.27 3.39.97.11-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.31 1.19-3.13-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.19a11.06 11.06 0 0 1 2.9-.39c.99 0 1.98.13 2.9.39 2.2-1.5 3.17-1.19 3.17-1.19.63 1.58.23 2.75.11 3.04.74.82 1.19 1.86 1.19 3.13 0 4.45-2.72 5.44-5.31 5.72.42.36.79 1.08.79 2.18 0 1.57-.01 2.84-.01 3.23 0 .31.21.67.8.56A11.53 11.53 0 0 0 23.5 12.02C23.5 5.74 18.27.5 12 .5z"/></svg>
              </a>

              <a href="https://www.linkedin.com/in/bipin-yadav-8a29942b8/?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-700 text-white" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.78v2.14h.07c.66-1.24 2.27-2.54 4.68-2.54 5 0 5.93 3.29 5.93 7.56V24h-5V15.5c0-2.05-.04-4.69-2.86-4.69-2.86 0-3.3 2.24-3.3 4.55V24h-5V8z"/></svg>
              </a>

              <a href="https://wa.me/917372933578" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-emerald-600 text-white" aria-label="WhatsApp">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.52 3.48A11.94 11.94 0 0 0 12 .25 11.9 11.9 0 0 0 .51 12c0 2.11.55 4.16 1.6 5.95L.25 23.75l5.08-1.32c1.75.96 3.73 1.46 5.85 1.46 6.58 0 11.95-5.37 11.95-11.99 0-3.2-1.25-6.2-3.51-8.62zM12 21.5c-1.88 0-3.64-.52-5.18-1.43l-.37-.23-3.01.78.8-2.88-.24-.38A9.5 9.5 0 0 1 2.5 12 9.5 9.5 0 0 1 12 2.5c2.53 0 4.9.99 6.69 2.78A9.4 9.4 0 0 1 21.5 12c0 5.25-4.25 9.5-9.5 9.5zm5.3-7.9c-.29-.15-1.7-.84-1.96-.94-.26-.09-.45-.15-.64.15-.18.29-.7.94-.85 1.13-.15.19-.29.22-.54.07-.26-.15-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.78-.15-.28-.02-.43.12-.57.12-.12.26-.28.39-.42.13-.14.17-.24.26-.4.09-.15.05-.29-.02-.44-.07-.15-.64-1.54-.88-2.12-.23-.55-.47-.48-.64-.49-.17-.01-.37-.01-.57-.01-.19 0-.5.07-.77.33-.27.26-1.02 1-1.02 2.45 0 1.45 1.05 2.86 1.19 3.06.14.2 2.05 3.3 4.97 4.62 2.92 1.32 2.92.88 3.45.83.53-.05 1.7-.68 1.94-1.33.24-.65.24-1.21.17-1.33-.07-.12-.26-.2-.55-.35z"/></svg>
              </a>
            </div>

            <div className="mt-6 text-xs text-gray-300">| Copyright ©2025 Dev Aashu K.Rajbhar. Built with love and code. All Rights Reserved |</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
