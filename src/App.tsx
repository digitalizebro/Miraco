import { useState } from 'react';
import { Phone, MapPin, Clock, Users, Utensils, Leaf, Coffee, Car, CreditCard, Baby, Accessibility, X } from 'lucide-react';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    people: '2',
    date: '',
    time: '',
    phone: ''
  });

  const handleReservation = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi! I'd like to make a reservation at Miraco Restaurant\n\nName: ${formData.name}\nNumber of People: ${formData.people}\nDate: ${formData.date}\nTime: ${formData.time}\nContact: ${formData.phone}`;
    const whatsappUrl = `https://wa.me/919999885716?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setIsModalOpen(false);
    setFormData({ name: '', people: '2', date: '', time: '', phone: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <Utensils className="h-8 w-8 text-orange-600" />
              <span className="ml-2 text-2xl font-bold text-gray-800">Miraco</span>
              <span className="ml-2 text-sm text-gray-600 hidden sm:inline">North Indian Restaurant</span>
            </div>
            <div className="flex gap-3">
              <a
                href="https://wa.me/919999885716"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <a
                href="tel:+919999885716"
                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span className="hidden sm:inline">Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-100 to-amber-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-800 mb-4">
            Welcome to Miraco
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-8">
            Authentic North Indian Cuisine in a Cozy & Upmarket Setting
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
          >
            Reserve Your Table
          </button>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Why Choose Miraco?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-orange-50 rounded-xl hover:shadow-lg transition-shadow">
              <Coffee className="h-12 w-12 text-orange-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Great Desserts</h3>
              <p className="text-gray-600">Indulge in our delicious dessert selection</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-xl hover:shadow-lg transition-shadow">
              <Leaf className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Vegan & Vegetarian</h3>
              <p className="text-gray-600">Extensive plant-based options available</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-xl hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Perfect for Groups</h3>
              <p className="text-gray-600">Spacious seating for families & friends</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-xl hover:shadow-lg transition-shadow">
              <Accessibility className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Fully Accessible</h3>
              <p className="text-gray-600">Wheelchair-friendly entrance & facilities</p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Options */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Service Options</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {['Dine-in', 'Takeaway', 'Delivery', 'No-contact Delivery'].map((service) => (
              <div key={service} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
                <div className="text-orange-600 font-semibold text-lg">{service}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Options & Popular For */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Dining Options</h2>
              <div className="space-y-4">
                {['Brunch', 'Lunch', 'Dinner', 'Dessert', 'Table Service'].map((option) => (
                  <div key={option} className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                    <Clock className="h-6 w-6 text-orange-600" />
                    <span className="text-lg text-gray-700">{option}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Special Offerings</h2>
              <div className="space-y-4">
                {['All You Can Eat', 'Coffee', 'Quick Bite', 'Small Plates', 'Vegan Options', 'Vegetarian Options'].map((offering) => (
                  <div key={offering} className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg">
                    <Utensils className="h-6 w-6 text-orange-600" />
                    <span className="text-lg text-gray-700">{offering}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atmosphere & Amenities */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Atmosphere & Amenities</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🪑', text: 'Casual & Cozy' },
              { icon: '✨', text: 'Trendy & Upmarket' },
              { icon: '🤫', text: 'Quiet Ambiance' },
              { icon: '👶', text: 'Good for Kids' },
              { icon: '🎂', text: 'Kids Birthday Parties' },
              { icon: '🍽️', text: 'Solo Dining Friendly' }
            ].map((item) => (
              <div key={item.text} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="text-gray-700 font-medium">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Practical Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-orange-50 p-6 rounded-xl">
              <Car className="h-10 w-10 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Parking</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Free Parking Lot</li>
                <li>✓ Plenty of Parking</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl">
              <CreditCard className="h-10 w-10 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Payment Options</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Credit Cards</li>
                <li>✓ Debit Cards</li>
                <li>✓ NFC Mobile Payments</li>
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-xl">
              <Baby className="h-10 w-10 text-orange-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3">Family Friendly</h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Good for Kids</li>
                <li>✓ Birthday Parties</li>
                <li>✓ Group Reservations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Map */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Visit Us</h2>
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Address</h3>
                    <p className="text-gray-700">
                      G-4, First Floor, Pushkar Enclave<br />
                      Paschim Vihar, New Delhi<br />
                      Delhi 110063
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Contact</h3>
                    <a href="tel:+919999885716" className="text-orange-600 hover:underline text-lg">
                      09999 885716
                    </a>
                  </div>
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Reserve a Table
                  </button>
                </div>
                <div className="pt-2 text-sm text-gray-600 text-center">
                  Reservations recommended for Brunch & Lunch
                </div>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d112027.68439136315!2d77.09229669999999!3d28.663756499999998!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05237e548423%3A0xd094180d16eaa33c!2sMiraco!5e0!3m2!1sen!2sin!4v1768657679105!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '0.5rem' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Utensils className="h-8 w-8 text-orange-500" />
            <span className="ml-2 text-2xl font-bold">Miraco</span>
          </div>
          <p className="text-gray-400 mb-4">Authentic North Indian Restaurant</p>
          <div className="flex justify-center gap-4 mb-4">
            <a
              href="https://wa.me/919999885716"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:text-green-300 transition-colors"
            >
              WhatsApp
            </a>
            <span className="text-gray-600">|</span>
            <a href="tel:+919999885716" className="text-orange-400 hover:text-orange-300 transition-colors">
              Call Us
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            &copy; 2024 Miraco Restaurant. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Reservation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-fadeIn">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Reserve Your Table</h2>
            <form onSubmit={handleReservation} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of People *</label>
                <select
                  required
                  value={formData.people}
                  onChange={(e) => setFormData({ ...formData, people: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Person' : 'People'}
                    </option>
                  ))}
                  <option value="10+">10+ People</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                <input
                  type="time"
                  required
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Continue to WhatsApp
              </button>
              <p className="text-sm text-gray-500 text-center">
                We'll get back to you soon to confirm your reservation
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
