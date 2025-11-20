import React from "react";

// UrbanTrinkets - single-file React component preview
// Tailwind CSS utility classes assumed available in the hosting environment.

export default function UrbanTrinketsSite() {
  const products = [
    { id: 1, name: "Layered Chain Set", price: "₹499", desc: "Trendy layered chains - set of 3.", img: "https://via.placeholder.com/300x300?text=Chain" },
    { id: 2, name: "Boho Hoop Pair", price: "₹299", desc: "Lightweight boho hoops for daily wear.", img: "https://via.placeholder.com/300x300?text=Hoops" },
    { id: 3, name: "Statement Ring", price: "₹399", desc: "Bold cocktail ring, adjustable.", img: "https://via.placeholder.com/300x300?text=Ring" },
    { id: 4, name: "Charm Anklet", price: "₹249", desc: "Cute charms, ideal for summers.", img: "https://via.placeholder.com/300x300?text=Anklet" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo (SVG) */}
            <div className="w-12 h-12 bg-gradient-to-br from-pink-300 to-purple-400 rounded-md flex items-center justify-center shadow">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="white"/>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold">UrbanTrinkets</h1>
              <p className="text-xs text-gray-500">Western · Trendy · Wholesale</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#products" className="hover:text-pink-500">Products</a>
            <a href="#wholesale" className="hover:text-pink-500">Wholesale</a>
            <a href="#about" className="hover:text-pink-500">About</a>
            <a href="#contact" className="hover:text-pink-500">Contact</a>
            <a href="#" className="bg-pink-500 text-white px-4 py-2 rounded-md text-sm">Shop Now</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-sm text-pink-500 font-medium">Wholesale · New Arrivals</p>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-4">Western & Trendy Jewellery — Bulk Prices</h2>
            <p className="mt-4 text-gray-600">Stylish necklaces, earrings, rings and anklets — curated for boutiques and resellers. Low MOQ, fast dispatch across India.</p>

            <div className="mt-6 flex gap-3">
              <a href="#wholesale" className="bg-purple-600 text-white px-5 py-3 rounded-md shadow">Wholesale Enquiry</a>
              <a href="#products" className="border border-gray-300 px-5 py-3 rounded-md">View Products</a>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-gray-600">
              <li>✓ Low MOQ (50 pcs)</li>
              <li>✓ Fast shipping</li>
              <li>✓ UPI / Bank / COD</li>
              <li>✓ Custom packaging</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <img src="https://via.placeholder.com/600x420?text=Trendy+Jewellery" alt="hero" className="w-full h-72 object-cover rounded-md" />
          </div>
        </section>

        {/* Product Grid */}
        <section id="products" className="mt-12">
          <h3 className="text-2xl font-semibold mb-4">Featured Products</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                <img src={p.img} alt={p.name} className="w-full h-56 object-cover" />
                <div className="p-4">
                  <h4 className="font-medium">{p.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">{p.desc}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-lg font-semibold">{p.price}</div>
                    <button className="text-sm px-3 py-1 border rounded-md">Quick View</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Wholesale section */}
        <section id="wholesale" className="mt-12 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg p-6">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Wholesale Orders & Resellers</h3>
              <p className="mt-2 text-gray-600">Tell us your required styles, quantities and delivery city. We will send a catalog, price list and sample options.</p>
              <ul className="mt-3 text-sm text-gray-600">
                <li>• MOQ: 50 pieces per design</li>
                <li>• Payment: UPI / Bank Transfer / COD available</li>
                <li>• Custom branding & packaging on request</li>
              </ul>
            </div>

            <form className="mt-6 md:mt-0 bg-white p-4 rounded-md shadow-sm w-full md:w-1/2">
              <label className="block text-sm">Business Name</label>
              <input className="w-full border px-3 py-2 rounded mt-1" placeholder="Your shop or brand name" />

              <label className="block text-sm mt-3">City</label>
              <input className="w-full border px-3 py-2 rounded mt-1" placeholder="e.g. Mumbai" />

              <label className="block text-sm mt-3">Products / Qty needed</label>
              <input className="w-full border px-3 py-2 rounded mt-1" placeholder="e.g. 100 earrings, 50 necklaces" />

              <label className="block text-sm mt-3">Contact (phone / email)</label>
              <input className="w-full border px-3 py-2 rounded mt-1" placeholder="Mobile number or email" />

              <button className="mt-4 w-full bg-pink-500 text-white py-2 rounded">Send Enquiry</button>
            </form>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-12 bg-white rounded-lg shadow p-6">
          <h3 className="text-2xl font-semibold">About UrbanTrinkets</h3>
          <p className="mt-3 text-gray-600">UrbanTrinkets sources on-trend western jewellery made for boutiques, resellers and online stores. We focus on lightweight, fashion-forward designs with consistent quality and attractive wholesale pricing.</p>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-12 grid md:grid-cols-2 gap-6 items-start">
          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-semibold">Contact Us</h4>
            <p className="text-sm text-gray-600 mt-2">WhatsApp / Phone: +91 98765 43210</p>
            <p className="text-sm text-gray-600">Email: wholesale@urbantrinkets.co</p>

            <div className="mt-4">
              <h5 className="text-sm font-medium">Address</h5>
              <p className="text-sm text-gray-600 mt-1">Mumbai, Maharashtra (Dispatch from Pune available)</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h4 className="font-semibold">Business Hours</h4>
            <p className="text-sm text-gray-600 mt-2">Mon–Sat: 10:00 – 18:00</p>
            <p className="text-sm text-gray-600 mt-4">Follow us on Instagram: @urbantrinkets_official</p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between">
          <div>© {new Date().getFullYear()} UrbanTrinkets — All rights reserved.</div>
          <div className="flex gap-4 mt-3 md:mt-0">
            <a href="#">Privacy</a>
            <a href="#">T&C</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
