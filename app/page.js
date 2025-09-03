"use client";  
import { motion } from "framer-motion";

function Card({ title, desc }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 text-center hover:shadow-lg transition">
      <h4 className="font-semibold text-xl mb-2">{title}</h4>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}

export default function AIRakshaLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="flex justify-between items-center p-6 shadow-sm bg-white">
        <h1 className="text-2xl font-bold text-blue-600">AI Raksha</h1>
        <nav className="space-x-6">
          <a href="#features" className="hover:text-blue-600">Features</a>
          <a href="#about" className="hover:text-blue-600">About</a>
          <a href="#contact" className="hover:text-blue-600">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-b from-blue-100 to-white">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold mb-4"
        >
          AI Raksha – Smart Safety, Smart Yatra!  
        </motion.h2>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Travel karo bina darr ke! AI Raksha keeps you informed, safe, aur connected – all in one app.
        </p>
        <button className="mt-6 px-6 py-3 text-lg rounded-2xl bg-blue-600 text-white hover:bg-blue-700">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-12">Key Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
          {[
            { title: "AI Risk Analysis", desc: "Live crime & weather risk updates with predictive alerts." },
            { title: "Geo-Fencing Alerts", desc: "Safe route suggestions when entering risk-prone areas." },
            { title: "Blockchain Digital ID", desc: "Privacy-friendly verification for emergencies." },
            { title: "Integrated Response", desc: "Quick one-touch access to police & embassies." }
          ].map((f, i) => (
            <Card key={i} title={f.title} desc={f.desc} />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 text-center">
        <h3 className="text-3xl font-bold mb-6">About AI Raksha</h3>
        <p className="max-w-2xl mx-auto text-gray-600">
          AI Raksha ka mission hai smart technology se tourism ko safer banana. Real-time intelligence aur emergency response ka perfect combo, ek smart aur secure yatra ke liye.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
        <p className="text-gray-600 mb-6">Partner ya query? Apna email bhejo aur hum aapse connect karenge.</p>
        <div className="flex justify-center gap-4">
          <input type="email" placeholder="Enter your email" className="border p-2 rounded w-64" />
          <button className="px-6 bg-blue-600 text-white rounded hover:bg-blue-700">Submit</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 bg-white border-t mt-10 text-gray-600">
        © {new Date().getFullYear()} AI Raksha. All rights reserved.
      </footer>
    </div>
  );
}
