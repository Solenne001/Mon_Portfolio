import React from "react";
import { motion } from "framer-motion";
import './index.css'; // Tailwind CSS

function App() {
  const projects = [
    {
      id: 1,
      title: "Application de gestion de tâches",
      description: "Application web permettant de gérer efficacement les tâches quotidiennes avec une interface intuitive.",
      tags: ["React", "Node.js", "Express", "MongoDB"],
      link: "https://github.com/Solenne001/task-manager",
    },
    {
      id: 2,
      title: "Portfolio personnel",
      description: "Site vitrine présentant mes compétences, projets et services en développement web.",
      tags: ["HTML", "CSS", "JavaScript"],
      link: "https://github.com/Solenne001/portfolio",
    },
    {
      id: 3,
      title: "Application mobile de recettes",
      description: "Application mobile permettant de découvrir et enregistrer des recettes de cuisine.",
      tags: ["Flutter", "Firebase"],
      link: "https://github.com/Solenne001/recipe-app",
    },
  ];

  const services = [
    { id: 1, title: "Sites vitrine", text: "Création de sites web modernes et responsives pour une présence en ligne efficace." },
    { id: 2, title: "Applications web", text: "Développement d'applications web interactives et performantes." },
    { id: 3, title: "Applications mobiles", text: "Conception d'applications mobiles natives et multiplateformes." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto p-6 flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=64&h=64&q=80"
            alt="Solenne TOMETY"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h1 className="text-xl font-semibold">TOMETY Solenne — Développeuse Web</h1>
            <p className="text-sm text-slate-500">HTML, CSS, React JS, Node JS, Flutter, Java, PHP</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#projects" className="hover:underline">Projets</a>
          <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700">Contact</button>
        </nav>
      </motion.header>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8 items-center"
      >
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="text-4xl font-extrabold mb-4">Je crée des expériences web claires et rapides</h2>
          <p className="text-slate-600 mb-6">
            Développeuse web passionnée basée à Lomé, Togo, je combine créativité et rigueur technique pour concevoir des expériences numériques performantes et accessibles. Forte d'une formation en développement logiciel et d'une expertise en technologies front-end et back-end, je m'engage à aider les entreprises et freelances à se démarquer en ligne.
          </p>
          <div className="flex gap-4">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <a href="#projects">Voir mes projets</a>
            </motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
              <a href="#contact">Me contacter</a>
            </motion.button>
          </div>
        </motion.div>
      </motion.section>

      {/* Services */}
      <motion.section
        id="services"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto p-6 mt-8"
      >
        <h3 className="text-2xl font-semibold mb-4">Ce que je propose</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, duration: 0.6, delay: i * 0.1 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 bg-white rounded-2xl shadow-sm"
            >
              <h4 className="font-semibold mb-2">{s.title}</h4>
              <p className="text-slate-600 text-sm">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Projets */}
      <motion.section
        id="projects"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto p-6 mt-8"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold mb-4">Projets récents</h3>
          <button className="text-sm text-slate-500 hover:underline">Voir tout</button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.link}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="block bg-white rounded-2xl p-5 shadow hover:shadow-md"
            >
              <h4 className="font-semibold mb-2">{p.title}</h4>
              <p className="text-sm text-slate-600 mb-3">{p.description}</p>
              <div className="flex gap-2 flex-wrap text-xs">
                {p.tags.map((t) => (<span key={t} className="px-2 py-1 rounded-full bg-slate-100">{t}</span>))}
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>

      {/* Contact */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto p-6 mt-12 mb-24"
      >
        <h3 className="text-2xl font-semibold mb-4">Contact</h3>
        <p className="text-slate-600 mb-4">Envie de travailler ensemble ? Écris-moi un message.</p>
        <form className="grid gap-4">
          <input type="text" name="name" placeholder="Ton nom" className="p-3 rounded-lg border border-slate-200" />
          <input type="email" name="email" placeholder="Ton e-mail" className="p-3 rounded-lg border border-slate-200" />
          <textarea name="message" placeholder="Ton message" rows={5} className="p-3 rounded-lg border border-slate-200" />
          <div className="flex gap-3">
            <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Envoyer</motion.button>
            <a href="mailto:tomsosso2@gmail.com" className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">Email</a>
            <a href="https://wa.me/22892863474" className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50">WhatsApp</a>
          </div>
        </form>
      </motion.section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-t mt-12 py-6"
      >
        <div className="max-w-6xl mx-auto text-center text-sm text-slate-500">© {new Date().getFullYear()} TOMETY Solenne — Développement web</div>
      </motion.footer>
    </div>
  );
}

export default App;
