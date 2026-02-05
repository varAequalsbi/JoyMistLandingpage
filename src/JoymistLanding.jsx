import React, { useState } from 'react';
import { ShoppingBag, MessageCircle, Star, Check, Menu, X, ArrowRight, Droplets, Leaf, ShieldCheck, Sparkles } from 'lucide-react';

const JoymistLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Product Data extracted from your images
  const products = [
    {
      id: 1,
      name: "Active Fresh",
      price: "IDR 35.000",
      description: "Dapatkan kesegaran menthol dan peppermint untuk tubuh yang segar sepanjang hari. Cocok untuk aktivitas berat/olahraga.",
      color: "bg-blue-50",
      accent: "text-blue-600",
      imgPlaceholder: "public/Images/ActiveFresh.png", // Replace with your 'Active Fresh' image
      links: { shopee: "#", tokped: "#", wa: "#" }
    },
    {
      id: 2,
      name: "Herbal Calm",
      price: "IDR 35.000",
      description: "Aroma therapy yang menenangkan. Membantu relaksasi, mengurangi stress, dan meningkatkan konsentrasi.",
      color: "bg-green-50",
      accent: "text-green-600",
      imgPlaceholder: "public/Images/HerbalCalm.png", // Replace with your 'Herbal Calm' image
      links: { shopee: "#", tokped: "#", wa: "#" }
    },
    {
      id: 3,
      name: "Whitening Bright Care",
      price: "IDR 38.000",
      description: "Bye ketiak hitam! Dengan Niacinamide dan Ekstrak Aloe Vera untuk mencerahkan dan melembutkan kulit.",
      color: "bg-teal-50",
      accent: "text-teal-600",
      imgPlaceholder: "public/Images/WhiteningBrightCare.png", // Replace with your 'Whitening' image
      links: { shopee: "#", tokped: "#", wa: "#" }
    },
    {
      id: 4,
      name: "Pure Essence",
      price: "IDR 35.000",
      description: "Non-parfum. Mengandalkan tawas & clove oil alami. Bebas bau badan tanpa mengganggu aroma parfum favoritmu.",
      color: "bg-gray-50",
      accent: "text-gray-600",
      imgPlaceholder: "public/Images/PureEssence.png", // Replace with your 'Pure Essence' image
      links: { shopee: "#", tokped: "#", wa: "#" }
    }
  ];

  const benefits = [
    { icon: <Leaf className="w-8 h-8 text-green-500" />, title: "Bahan Alami", desc: "Diformulasikan dengan bahan pilihan termasuk tawas dan ekstrak tumbuhan." },
    { icon: <ShieldCheck className="w-8 h-8 text-blue-500" />, title: "Non Alkohol", desc: "Aman untuk kulit sensitif, tidak perih, dan halal digunakan." },
    { icon: <Sparkles className="w-8 h-8 text-purple-500" />, title: "Tidak Meninggalkan Noda", desc: "Formula bening seperti air, tidak membuat baju kuning atau berkerak." },
    { icon: <Droplets className="w-8 h-8 text-cyan-500" />, title: "Perlindungan 24 Jam", desc: "Bebas bau badan seharian penuh dengan sekali semprot." },
  ];

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-teal-600 tracking-tighter">
            Joymist<span className="text-gray-400 text-sm font-normal ml-1">Spray Your Joy</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-gray-600 font-medium">
            <a href="#home" className="hover:text-teal-600 transition">Home</a>
            <a href="#about" className="hover:text-teal-600 transition">About Us</a>
            <a href="#products" className="hover:text-teal-600 transition">Varian</a>
            <a href="#contact" className="hover:text-teal-600 transition">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col space-y-4 shadow-lg">
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About Us</a>
            <a href="#products" onClick={() => setIsMenuOpen(false)}>Varian</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="pt-32 pb-20 px-6 bg-gradient-to-b from-teal-50 to-white">
        <div className="container mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <span className="inline-block px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold mb-4">
              New Natural Deodorant Spray
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 text-gray-900">
              Spray Your Joy, <br />
              <span className="text-teal-500">Joy In Every Mist</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              Deodorant spray alami tanpa alkohol yang dirancang untuk memberikan kesegaran aroma dan percaya diri sepanjang hari. Aman, nyaman, dan tidak meninggalkan noda.
            </p>
            <a href="#products" className="inline-flex items-center px-8 py-3 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Beli Sekarang <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
          <div className="md:w-1/2 flex justify-center relative">
            {/* Abstract Background Shapes */}
            <div className="absolute w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob top-0 right-0"></div>
            <div className="absolute w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000 bottom-0 left-10"></div>
            
            {/* Placeholder for Hero Image (Group of bottles) */}
            <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl rotate-3 transform hover:rotate-0 transition duration-500">
               <img src="/api/placeholder/500/500" alt="Joymist Collection" className="rounded-xl w-full max-w-sm object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT & BENEFITS --- */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Mengapa Harus Joymist?</h2>
            <p className="text-gray-500">Joymist diformulasikan dengan bahan-bahan pilihan seperti Niacinamide, Aloe Vera, dan Tawas alami untuk menjaga kulit ketiak tetap sehat, cerah, dan segar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition text-center">
                <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-500 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PRODUCT CATALOG --- */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Pilih Varian Favoritmu</h2>
              <p className="text-gray-500 mt-2">Tersedia dalam kemasan Travel Size 60ml yang praktis.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 group flex flex-col">
                <div className={`h-64 ${product.color} relative overflow-hidden flex items-center justify-center`}>
                  <img 
                    src={product.imgPlaceholder} 
                    alt={product.name} 
                    className="h-56 object-contain transform group-hover:scale-110 transition duration-500" 
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                    {product.price}
                  </div>
                </div>
                
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className={`text-xl font-bold mb-2 ${product.accent}`}>{product.name}</h3>
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-6 flex-grow">{product.description}</p>
                  
                  <div className="space-y-3 mt-auto">
                    <button className="w-full py-2 border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 font-semibold flex justify-center items-center gap-2 transition">
                      <ShoppingBag size={18} /> Shopee
                    </button>
                    <button className="w-full py-2 border-2 border-green-500 text-green-500 rounded-lg hover:bg-green-50 font-semibold flex justify-center items-center gap-2 transition">
                      <ShoppingBag size={18} /> Tokopedia
                    </button>
                    <button className="w-full py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold flex justify-center items-center gap-2 transition shadow-md">
                      <MessageCircle size={18} /> Order via WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- INGREDIENTS BANNER --- */}
      <section className="py-16 bg-teal-600 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/water.png')]"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-2xl font-bold mb-8">What's Inside Joymist?</h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium opacity-90">
            {['Aqua', 'Potassium Alum (Tawas)', 'Niacinamide', 'Aloe Barbadensis Leaf Extract', 'Glycerin', 'Phenoxyethanol', 'Essential Oils'].map((item, idx) => (
              <span key={idx} className="bg-white/20 backdrop-blur px-4 py-2 rounded-full border border-white/30">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Joymist</h3>
              <p className="text-gray-400 leading-relaxed">
                Solusi praktis dan elegan untukmu. Spray your joy, joy in every mist. 
                Dibuat dengan cinta dan bahan alami untuk kenyamanan sepanjang hari.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="hover:text-teal-400 transition">Home</a></li>
                <li><a href="#about" className="hover:text-teal-400 transition">About Us</a></li>
                <li><a href="#products" className="hover:text-teal-400 transition">Catalog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <MessageCircle size={20} className="text-teal-400" />
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShoppingBag size={20} className="text-teal-400" />
                  <span>Joymist Official Shop</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Joymist Indonesia. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default JoymistLanding;