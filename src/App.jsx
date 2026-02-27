import { useState, useEffect } from "react";
import "./App.css";
import AOS from "aos";


import { FaChevronDown, FaMapMarkerAlt, FaWhatsapp, FaPhoneAlt, FaEnvelope, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";


function App() {
 const [open, setOpen] = useState(null);
 
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);



  
const toggleFAQ = (index) => {
  setOpen(open === index ? null : index);
};

  return (
    <div className="font-sans scroll-smooth">

      {/* NAVBAR */}
      <nav className="bg-white shadow-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <h1 className="text-2xl font-bold text-blue-900">
            ❄ Shivansh Enterprises
          </h1>

          <ul className="hidden md:flex gap-8 font-medium text-gray-700">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#services" className="hover:text-blue-600">Services</a></li>
            <li><a href="#faq" className="hover:text-blue-600">FAQ</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>

          <a
            href="tel:9999999999"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full shadow-lg hover:scale-105 transition"
          >
            📞 Call Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="h-screen bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1683134512538-7b390d0adc9e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWMlMjByZXBhaXJ8ZW58MHx8MHx8fDA%3D')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-indigo-900/80"></div>

        <div className="relative text-center text-white max-w-3xl px-6" data-aos="fade-up">
          <h2 className="text-5xl font-extrabold mb-6">
            Expert AC Repair & Installation
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Reliable • Affordable • Same Day Service in Bhopal
          </p>
          <a
            href="tel:9999999999"
            className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold shadow-xl hover:scale-105 transition"
          >
            Book Service Now
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              About Our Company
            </h2>
            <p className="text-gray-600 mb-6">
              We provide trusted AC repair, gas refilling, installation
              and maintenance services across Bhopal.
            </p>
            <ul className="space-y-3 text-gray-700 font-medium">
              <li>✔ AC Repairing</li>
              <li>✔ Gas Refilling</li>
              <li>✔ AC Cleaning</li>
              <li>✔ AC Installation</li>
              <li>✔ AMC Maintenance</li>
            </ul>
          </div>

          <img
            data-aos="fade-left"
            src="https://plus.unsplash.com/premium_photo-1682126009570-3fe2399162f7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YWMlMjByZXBhaXJ8ZW58MHx8MHx8fDA%3D=80"
            alt="AC Repair"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <h2 className="text-4xl font-bold text-center text-blue-900 mb-16" data-aos="fade-up">
          Our Services
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            {
              name: "AC Servicing",
              img: "data:image/jpeg;base64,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",
              price: "₹499 - ₹799"
            },
            {
              name: "AC Installation",
              img: "data:image/webp;base64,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",
              price: "₹1299 - ₹1999"
            },
            {
              name: "AC Repair",
              img: "data:image/webp;base64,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",
              price: "₹599 - ₹2499"
            },
            {
              name: "AC Servicing",
              img: "https://th.bing.com/th/id/OIP.YueHUlRiNghmJ7SBlUISdQHaE7?w=257&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
              price: "₹499 - ₹799"
            },
            {
              name: "AC Installation",
              img: "https://th.bing.com/th/id/OIP.5yhyc3l3IkqTlfq8nYbq3QHaE7?w=265&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
              price: "₹1299 - ₹1999"
            },
            {
              name: "AC Repair",
              img: "https://th.bing.com/th/id/OIP.GrRlguiQrdLFHTNWf_m2KgHaFF?w=268&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
              price: "₹599 - ₹2499"
            }
          ].map((service, index) => (
            <div key={index}
              data-aos="zoom-in"
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition duration-300">

              <img
                src={service.img}
                alt="AC Service"
                className="h-56 w-full object-cover"
              />

              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-blue-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-green-600 font-bold">{service.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="min-h-screen bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-700 text-white  flex items-center px-6 py-12">

  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    {/* LEFT SIDE CONTENT */}
    <div>

      <h3 className="text-4xl font-extrabold text-white mb-12">
        Contact Us
      </h3>

      <h2 className="text-4xl font-extrabold mb-6 leading-tight">
        Get In Touch <br />
        <span className="text-yellow-400">With Shivansh Enterprises</span>
      </h2>

      <p className="text-gray-300 mb-10 text-lg">
        We provide fast and reliable AC repair, installation, and gas refilling 
        services across Bhopal. Contact us today for quick and professional support.
      </p>

     
      {/* CONTACT INFO */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">

  {/* Location */}
  <div className="flex items-start gap-4 bg-[#0b1238] p-5 rounded-xl hover:scale-105 transition">
    <div className="bg-yellow-400 p-3 rounded-full text-black">
      <FaMapMarkerAlt />
    </div>
    <div>
      <h4 className="font-bold mb-1">Location</h4>
      <p className="text-gray-300 text-sm">
        Bhopal, Madhya Pradesh
      </p>
    </div>
  </div>

  {/* Call */}
  <div className="flex items-start gap-4 bg-[#0b1238] p-5 rounded-xl hover:scale-105 transition">
    <div className="bg-yellow-400 p-3 rounded-full text-black">
      <FaPhoneAlt />
    </div>
    <div>
      <h4 className="font-bold mb-1">Call Us</h4>
      <a 
        href="tel:+919999999999"
        className="text-yellow-400 font-semibold text-sm hover:underline"
      >
        +91 9999999999
      </a>
    </div>
  </div>

  {/* Email */}
  <div className="flex items-start gap-4 bg-[#0b1238] p-5 rounded-xl hover:scale-105 transition">
    <div className="bg-yellow-400 p-3 rounded-full text-black">
      <FaEnvelope />
    </div>
    <div>
      <h4 className="font-bold mb-1">Email</h4>
      <a 
        href="mailto:shivanshenterprises@gmail.com"
        className="text-yellow-400 font-semibold text-xs hover:underline"
      >
        shivanshenterprises@gmail.com
      </a>
    </div>
  </div>

  {/* WhatsApp */}
  <div className="flex items-start gap-4 bg-[#0b1238] p-5 rounded-xl hover:scale-105 transition">
    <div className="bg-green-500 p-3 rounded-full text-white">
      <FaWhatsapp />
    </div>
    <div>
      <h4 className="font-bold mb-1">WhatsApp</h4>
      <a 
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-400 font-semibold text-sm hover:underline"
      >
        Chat Now
      </a>
    </div>
  </div>

</div>

    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="flex justify-center">
      <img
        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
        alt="AC Service"
        className="rounded-2xl shadow-2xl w-full max-w-md object-cover"
      />
    </div>

  </div>

</section>
      
      
      {/* ================= PREMIUM FAQ SECTION ================= */}

<section id="faq" className="py-24 px-6 bg-gradient-to-br from-blue-50 to-indigo-100">

  <div className="max-w-4xl mx-auto">

    <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">
      Frequently Asked Questions
    </h2>

    <div className="space-y-6">

      {[
        {
          q: "How often should I service my AC?",
          a: "We recommend servicing your AC every 6 months to maintain cooling efficiency and avoid major repairs."
        },
        {
          q: "Do you provide service warranty?",
          a: "Yes, we provide warranty on selected repair services and spare parts."
        },
        {
          q: "Do you provide gas refilling service?",
          a: "Yes, we provide safe and professional AC gas refilling service at affordable prices."
        },
        {
          q: "Do you cover all areas in Bhopal?",
          a: "Yes, Shivansh Enterprises provides AC services across all areas of Bhopal."
        },
        {
          q: "How can I book AC service?",
          a: "You can call us directly or book through WhatsApp for quick response."
        }
      ].map((item, index) => (

        <div
          key={index}
          className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300"
        >

          {/* QUESTION */}
          <div
            className="flex justify-between items-center p-5 cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <h3 className="font-semibold text-blue-900 text-lg">
              {item.q}
            </h3>

            <FaChevronDown
              className={`transition-transform duration-300 ${
                open === index ? "rotate-180 text-blue-600" : "text-gray-500"
              }`}
            />
          </div>

          {/* ANSWER */}
          <div
            className={`px-5 transition-all duration-500 ${
              open === index ? "max-h-40 pb-5 opacity-100" : "max-h-0 overflow-hidden opacity-0"
            }`}
          >
            <p className="text-gray-600 text-sm">
              {item.a}
            </p>
          </div>

        </div>
      ))}

    </div>

  </div>

</section>

      {/* FOOTER */}
      {/* ================= PREMIUM FOOTER ================= */}

<footer className="bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-700 text-white pt-16 pb-6 px-8">

  <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

    {/* Company Info */}
    <div>
      <h2 className="text-2xl font-bold mb-4">
        ❄ Shivansh Enterprises
      </h2>
      <p className="text-gray-200 text-sm leading-6">
        Professional AC Repair, Installation & Maintenance Services in Bhopal.
        Fast, reliable and affordable service at your doorstep.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-200">
        <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
        <li><a href="#about" className="hover:text-yellow-300">About</a></li>
        <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
        <li><a href="#faq" className="hover:text-yellow-300">FAQ</a></li>
        <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
      </ul>
    </div>

    {/* Our Services */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Our Services</h3>
      <ul className="space-y-2 text-gray-200 text-sm">
        <li>AC Repair</li>
        <li>AC Installation</li>
        <li>Gas Refilling</li>
        <li>AC Cleaning</li>
        <li>AMC Maintenance</li>
      </ul>
    </div>

    {/* Contact Info */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Contact Info</h3>
      <p className="text-gray-200 text-sm mb-2">📍 Bhopal, Madhya Pradesh</p>
      <p className="text-gray-200 text-sm mb-2">📞 +91 9999999999</p>
      <p className="text-gray-200 text-sm mb-4">📧 shivanshenterprises@gmail.com</p>

      {/* Social Icons */}
      <div className="flex gap-4 mt-4 text-xl">
        <a href="#" className="hover:text-yellow-300">🌐</a>
        <a href="#" className="hover:text-yellow-300">📘</a>
        <a href="#" className="hover:text-yellow-300">📸</a>
        <a href="#" className="hover:text-yellow-300">🐦</a>
      </div>
    </div>

  </div>

  {/* Bottom Line */}
  <div className="border-t border-white/20 mt-10 pt-6 text-center text-sm text-gray-300">
    ©2026 Shivansh Enterprises | All Rights Reserved
  </div>

</footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition"
      >
          <FaWhatsapp />
      </a>
      

    </div>
  );
}

export default App;