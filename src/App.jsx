import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'japiong_portfolio_data_v1'
const ADMIN_KEY = 'japiong_admin_authenticated'

const initialData = {
  about: {
    heading: "Junior Frontend Developer",
    text: "I build clean, modern, responsive websites and web apps with strong focus on UI/UX, API integration, and remote collaboration.",
    profileImage: '',
  },
  skills: {
    frontend: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    frameworks: ['React', 'Tailwind CSS'],
    tools: ['Git', 'API Integration', 'Vercel'],
  },
  projects: [
    {
      id: 1,
      title: 'Sporting WebApp Video API',
      description: 'A sports web application that fetches and displays sports videos using APIs.',
      tech: 'React, API, CSS',
      liveUrl: 'https://sporting-webapp-video-api.vercel.app/',
      githubUrl: 'https://github.com/',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 2,
      title: 'Bunkpurugu Oasis Guest House Website',
      description: 'Modern guest house website showing services and business information.',
      tech: 'React, Tailwind, Webflow',
      liveUrl: 'https://bunkpurugu-oasis-web.lovable.app',
      githubUrl: 'https://github.com/',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: 3,
      title: 'City Engineering Consult Website',
      description: 'Corporate website for an engineering consulting firm.',
      tech: 'React, CSS, Vercel',
      liveUrl: 'https://cityengineeringconsult.vibecode.run',
      githubUrl: 'https://github.com/',
      image: 'https://images.unsplash.com/photo-1521790360580-565907b1f4f8?auto=format&fit=crop&w=1200&q=80',
    },
  ],
  contact: {
    email: 'ebenezerbaajen@gmail.com',
    phone: '+233596204308',
    location: 'Ghana',
  },
  analytics: {
    messages: 0,
    visits: 0,
  },
}

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : initialData
  } catch {
    return initialData
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function App() {
  const path = window.location.pathname
  const [data, setData] = useState(loadData)
  const [adminAuth, setAdminAuth] = useState(() => localStorage.getItem(ADMIN_KEY) === '1')

  useEffect(() => {
    if (path === '/admin') return
    setData((prev) => {
      const next = { ...prev, analytics: { ...prev.analytics, visits: (prev.analytics.visits || 0) + 1 } }
      saveData(next)
      return next
    })
  }, [path])

  useEffect(() => {
    saveData(data)
  }, [data])

  const projectsCount = data.projects.length

  const Sections = () => (
    <div className="text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-700/30 bg-slate-900/80 backdrop-blur">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="font-semibold uppercase tracking-[0.2em] text-xs text-indigo-300">JAPIONG EBENEZER BAAJEN</div>
          <nav className="hidden md:flex gap-3 text-slate-300 text-sm">
            <a className="hover:text-white transition" href="#about">About</a>
            <a className="hover:text-white transition" href="#skills">Skills</a>
            <a className="hover:text-white transition" href="#projects">Projects</a>
            <a className="hover:text-white transition" href="#hire">Why Hire</a>
            <a className="hover:text-white transition" href="#contact">Contact</a>
            <a className="rounded-full border border-indigo-500 px-3 py-1 text-indigo-200 hover:bg-indigo-500/20" href="/admin">Admin</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 md:px-6 space-y-14">
        <section id="home" className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-900/40 p-6 md:p-10">
          <div className="absolute right-0 top-6 h-48 w-48 rounded-full bg-indigo-500/20 blur-3xl"></div>
          <div className="bg-white/10 p-4 rounded-2xl border border-white/20 max-w-xl">
            <p className="text-xs uppercase tracking-[0.25em] text-indigo-200">Junior Frontend Developer</p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold text-slate-100 leading-tight">Hi, I'm Japiong Ebenezer Baajen</h1>
            <p className="mt-4 text-slate-200 text-lg md:text-xl">Junior Frontend Developer | Building Modern Web Experiences</p>
            <p className="mt-3 text-slate-300">Passionate about building responsive modern websites, API-driven interfaces, and remote-friendly developer solutions aligned to client goals.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a href="#projects" className="rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400 transition">View Projects</a>
              <a href="#contact" className="rounded-full border border-indigo-300 px-4 py-2 text-sm font-semibold text-indigo-100 hover:bg-indigo-500/20 transition">Hire Me</a>
              <a download href="/" className="rounded-full border border-slate-300/30 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-700/40 transition">Download CV</a>
            </div>
          </div>
        </section>

        <section id="about" className="space-y-4">
          <div className="flex items-start justify-between gap-4 md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">About</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white">Professional developer bio</h2>
            </div>
            <div className="rounded-full border border-indigo-300/40 px-3 py-1 text-xs text-slate-200">Remote & Freelance Ready</div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card-soft p-5 rounded-2xl">
              <h3 className="font-semibold text-white text-xl">Junior Frontend Developer</h3>
              <p className="mt-3 text-slate-300">I build modern websites with strong UI/UX and responsive design. I integrate APIs, deploy to Vercel, and ship fast, polished products for remote clients.</p>
              <ul className="mt-3 space-y-2 text-slate-200 list-disc list-inside">
                <li>Passion for frontend development and design systems</li>
                <li>Experience building responsive websites and web apps</li>
                <li>API integration, deployment, and CI/CD workflows</li>
                <li>Remote collaboration with clear communication</li>
              </ul>
            </div>
            <div className="card-soft p-5 rounded-2xl flex flex-col items-center justify-center">
              <div className="overflow-hidden rounded-2xl border border-indigo-400/40 p-2 w-44 h-44 bg-slate-800">
                {data.about.profileImage ? (
                  <img src={data.about.profileImage} alt="Profile" className="w-full h-full object-cover rounded-xl" />
                ) : (
                  <div className="w-full h-full bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-100 text-xs">Profile image placeholder</div>
                )}
              </div>
              <p className="mt-3 text-slate-300">I love turning ideas into web experiences with clean code.</p>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">Skills</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">Modern toolchain for frontend delivery</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="card-soft p-4 rounded-2xl">
              <h3 className="text-indigo-200 font-semibold">Frontend</h3>
              <ul className="mt-2 text-slate-200 space-y-1"><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Responsive Design</li></ul>
            </div>
            <div className="card-soft p-4 rounded-2xl">
              <h3 className="text-indigo-200 font-semibold">Frameworks</h3>
              <ul className="mt-2 text-slate-200 space-y-1"><li>React</li><li>Tailwind CSS</li></ul>
            </div>
            <div className="card-soft p-4 rounded-2xl">
              <h3 className="text-indigo-200 font-semibold">Tools</h3>
              <ul className="mt-2 text-slate-200 space-y-1"><li>Git</li><li>API Integration</li><li>Deployment platforms (Vercel)</li></ul>
            </div>
          </div>
        </section>

        <section id="projects" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">Projects</p>
              <h2 className="text-2xl md:text-3xl font-semibold text-white">Featured work</h2>
            </div>
            <div className="text-xs text-slate-300">Total projects: {projectsCount}</div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {data.projects.map((project) => (
              <article key={project.id} className="card-soft p-4 rounded-2xl border border-indigo-300/10">
                <div className="h-40 w-full overflow-hidden rounded-xl bg-slate-700">
                  <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
                </div>
                <div className="mt-3">
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-1 text-slate-300 text-sm">{project.description}</p>
                  <p className="mt-2 text-xs text-indigo-300">Tech: {project.tech}</p>
                  <div className="mt-3 flex gap-2 flex-wrap">
                    <a href={project.liveUrl} target="_blank" className="text-xs px-3 py-1 rounded-full bg-indigo-500/85 text-white">Live Demo</a>
                    <a href={project.githubUrl} target="_blank" className="text-xs px-3 py-1 rounded-full border border-slate-500 text-slate-200">GitHub</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="hire" className="card-soft p-5 rounded-2xl border border-indigo-300/25">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">Why hire me</p>
              <h2 className="text-2xl font-semibold text-white">Built for remote work and dependable delivery</h2>
            </div>
            <span className="text-xs text-purple-200">Available for remote work & freelance projects</span>
          </div>
          <div className="mt-3 grid md:grid-cols-3 gap-3 text-slate-200 text-sm">
            <div className="rounded-xl border border-indigo-200/10 p-3">Clean modern UI design</div>
            <div className="rounded-xl border border-indigo-200/10 p-3">Fast responsive websites</div>
            <div className="rounded-xl border border-indigo-200/10 p-3">API integration and automation</div>
            <div className="rounded-xl border border-indigo-200/10 p-3">Reliable communication</div>
            <div className="rounded-xl border border-indigo-200/10 p-3">Remote collaboration ready</div>
          </div>
        </section>

        <section id="contact" className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-indigo-300">Contact</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-white">Let&apos;s build your next product</h2>
            <p className="text-slate-300">Email: {data.contact.email} · WhatsApp: {data.contact.phone}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card-soft p-4 rounded-2xl border border-indigo-400/20">
              <p className="text-slate-200">Available for Remote Work & Freelance Projects</p>
              <ul className="mt-2 text-slate-300 text-sm space-y-1">
                <li>● Responsive web app development</li>
                <li>● Component-driven UI and design systems</li>
                <li>● API integration and deployment</li>
              </ul>
            </div>
            <ContactForm onSubmit={() => setData((prev) => ({ ...prev, analytics: { ...prev.analytics, messages: (prev.analytics.messages || 0) + 1 } }))} />
          </div>
        </section>
      </main>
    </div>
  )

  function ContactForm({ onSubmit }) {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    const [status, setStatus] = useState('')

    const submit = (e) => {
      e.preventDefault()
      if (!name || !email || !message) {
        setStatus('Please complete all fields.')
        return
      }
      onSubmit()
      setStatus('Message sent! I will respond ASAP.')
      setName('')
      setEmail('')
      setMessage('')
    }

    return (
      <form onSubmit={submit} className="bg-slate-900/80 rounded-2xl border border-slate-700 p-4 space-y-3">
        <input className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <textarea className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-slate-100" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Message" rows={4} />
        <button className="w-full rounded-lg bg-indigo-500 px-3 py-2 text-sm font-semibold hover:bg-indigo-400">Send message</button>
        {status && <p className="text-xs text-indigo-200">{status}</p>}
      </form>
    )
  }

  const [adminState, setAdminState] = useState({ username: '', password: '' })
  const [adminError, setAdminError] = useState('')
  const [newProject, setNewProject] = useState({ title: '', description: '', tech: '', liveUrl: '', githubUrl: '', image: '' })
  const [editId, setEditId] = useState(null)
  const [contentEditor, setContentEditor] = useState({ aboutHeading: data.about.heading, aboutText: data.about.text, email: data.contact.email, phone: data.contact.phone })

  const sortedProjects = useMemo(() => [...data.projects].sort((a, b) => b.id - a.id), [data.projects])

  function login(e) {
    e.preventDefault()
    if (adminState.username === 'admin' && adminState.password === 'developer@123') {
      localStorage.setItem(ADMIN_KEY, '1')
      setAdminAuth(true)
      setAdminError('')
      return
    }
    setAdminError('Invalid login credentials. Use admin / developer@123')
  }

  function logout() {
    localStorage.removeItem(ADMIN_KEY)
    setAdminAuth(false)
    window.location.pathname = '/'
  }

  function handleProjectSave(e) {
    e.preventDefault()
    if (!newProject.title || !newProject.description) return
    if (editId) {
      setData((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === editId ? { ...p, ...newProject, id: editId } : p)),
      }))
      setEditId(null)
    } else {
      setData((prev) => ({
        ...prev,
        projects: [{ ...newProject, id: Date.now() }, ...prev.projects],
      }))
    }
    setNewProject({ title: '', description: '', tech: '', liveUrl: '', githubUrl: '', image: '' })
  }

  function handleProjectImage(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setNewProject((prev) => ({ ...prev, image: reader.result }))
    reader.readAsDataURL(file)
  }

  function fillEdit(project) {
    setEditId(project.id)
    setNewProject({ ...project })
  }

  function deleteProject(id) {
    setData((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) }))
  }

  function updateContent(e) {
    e.preventDefault()
    setData((prev) => ({
      ...prev,
      about: { ...prev.about, heading: contentEditor.aboutHeading, text: contentEditor.aboutText },
      contact: { ...prev.contact, email: contentEditor.email, phone: contentEditor.phone },
    }))
  }

  function handleProfileUpload(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setData((prev) => ({ ...prev, about: { ...prev.about, profileImage: reader.result } }))
    reader.readAsDataURL(file)
  }

  if (path === '/admin') {
    if (!adminAuth) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 p-4 flex items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <h1 className="text-2xl font-bold">Admin Login</h1>
            <p className="text-sm mt-1 text-slate-300">Secure portfolio admin</p>
            <form className="mt-4 space-y-3" onSubmit={login}>
              <input placeholder="Username" className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3 py-2" value={adminState.username} onChange={(e) => setAdminState((prev) => ({ ...prev, username: e.target.value }))} />
              <input type="password" placeholder="Password" className="w-full rounded-xl border border-slate-600 bg-slate-800 px-3 py-2" value={adminState.password} onChange={(e) => setAdminState((prev) => ({ ...prev, password: e.target.value }))} />
              <button className="w-full rounded-xl bg-indigo-500 py-2 text-sm font-semibold text-white">Login</button>
              {adminError && <p className="text-xs text-red-300">{adminError}</p>}
            </form>
          </div>
        </div>
      )
    }

    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-300 text-xs uppercase tracking-[0.2em]">Admin Dashboard</p>
              <h1 className="text-2xl md:text-3xl font-bold">Portfolio CMS</h1>
            </div>
            <div>
              <button onClick={logout} className="rounded-md border border-slate-400 px-3 py-1 text-xs">Logout</button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="card-soft p-3 rounded-xl">
              <div className="text-xs uppercase text-slate-300">Total Projects</div>
              <div className="text-2xl font-bold text-indigo-200">{data.projects.length}</div>
            </div>
            <div className="card-soft p-3 rounded-xl">
              <div className="text-xs uppercase text-slate-300">Messages Received</div>
              <div className="text-2xl font-bold text-indigo-200">{data.analytics.messages || 0}</div>
            </div>
            <div className="card-soft p-3 rounded-xl">
              <div className="text-xs uppercase text-slate-300">Site Visits</div>
              <div className="text-2xl font-bold text-indigo-200">{data.analytics.visits || 0}</div>
            </div>
          </div>

          <section className="card-soft p-4 rounded-2xl border border-slate-700">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-white">Content Editor</h2>
              <span className="text-xs text-indigo-300">Edit about and contact details</span>
            </div>
            <form onSubmit={updateContent} className="mt-3 grid gap-2 md:grid-cols-2">
              <input value={contentEditor.aboutHeading} onChange={(e) => setContentEditor((p) => ({ ...p, aboutHeading: e.target.value }))} placeholder="About heading" className="rounded-lg border border-slate-600 bg-slate-800 p-2" />
              <input value={contentEditor.email} onChange={(e) => setContentEditor((p) => ({ ...p, email: e.target.value }))} placeholder="Email" className="rounded-lg border border-slate-600 bg-slate-800 p-2" />
              <textarea value={contentEditor.aboutText} onChange={(e) => setContentEditor((p) => ({ ...p, aboutText: e.target.value }))} placeholder="About text" className="rounded-lg border border-slate-600 bg-slate-800 p-2 md:col-span-2" rows={3} />
              <input value={contentEditor.phone} onChange={(e) => setContentEditor((p) => ({ ...p, phone: e.target.value }))} placeholder="Phone" className="rounded-lg border border-slate-600 bg-slate-800 p-2" />
              <button type="submit" className="rounded-lg bg-indigo-500 px-3 py-2 text-sm font-semibold text-white">Save Content</button>
            </form>
            <div className="mt-3">
              <label className="text-sm text-slate-300">Upload profile picture</label>
              <input type="file" className="mt-1 text-xs" onChange={handleProfileUpload} />
            </div>
          </section>

          <section className="card-soft p-4 rounded-2xl border border-slate-700">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-semibold text-white">Project Management</h2>
                <p className="text-xs text-slate-400">Add, edit, and remove portfolio projects</p>
              </div>
              <span className="text-xs text-indigo-300">{sortedProjects.length} projects</span>
            </div>
            <form onSubmit={handleProjectSave} className="mt-3 grid gap-2 md:grid-cols-2">
              <input required value={newProject.title} onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))} placeholder="Project Title" className="rounded-lg border border-slate-600 bg-slate-800 p-2" />
              <input value={newProject.tech} onChange={(e) => setNewProject((p) => ({ ...p, tech: e.target.value }))} placeholder="Tech Stack" className="rounded-lg border border-slate-600 bg-slate-800 p-2" />
              <input value={newProject.liveUrl} onChange={(e) => setNewProject((p) => ({ ...p, liveUrl: e.target.value }))} placeholder="Live URL" className="rounded-lg border border-slate-600 bg-slate-800 p-2 md:col-span-2" />
              <input value={newProject.githubUrl} onChange={(e) => setNewProject((p) => ({ ...p, githubUrl: e.target.value }))} placeholder="GitHub URL" className="rounded-lg border border-slate-600 bg-slate-800 p-2 md:col-span-2" />
              <textarea value={newProject.description} onChange={(e) => setNewProject((p) => ({ ...p, description: e.target.value }))} placeholder="Description" className="rounded-lg border border-slate-600 bg-slate-800 p-2 md:col-span-2" rows={2} />
              <div className="md:col-span-2">
                <label className="text-xs text-slate-300">Project Image</label>
                <input type="file" className="block mt-1 text-xs" onChange={handleProjectImage} />
                {newProject.image && <img src={newProject.image} alt="Upload preview" className="mt-2 h-20 w-full object-cover rounded-md border" />}
              </div>
              <button type="submit" className="rounded-lg bg-indigo-500 px-3 py-2 text-sm font-semibold">{editId ? 'Update Project' : 'Add Project'}</button>
            </form>
            <div className="mt-3 space-y-2">
              {sortedProjects.map((project) => (
                <div key={project.id} className="rounded-xl border border-slate-700 p-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="text-sm">
                    <div className="font-semibold text-slate-100">{project.title}</div>
                    <div className="text-xs text-slate-300">{project.tech}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => fillEdit(project)} className="rounded-md border border-indigo-500 px-2 py-1 text-xs text-indigo-200">Edit</button>
                    <button onClick={() => deleteProject(project.id)} className="rounded-md border border-red-500 px-2 py-1 text-xs text-red-200">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="text-right text-xs text-slate-400">Go back to <a href="/" className="text-indigo-300">Portfolio</a></div>
        </div>
      </div>
    )
  }

  return (
    <div className="smooth-scroll min-h-screen">
      <Sections />
    </div>
  )
}

export default App
