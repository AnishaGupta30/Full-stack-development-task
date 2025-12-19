import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export const LandingPage = () => {
  const { projects, clients, addContactForm, addEmailSubscription } = useData();

  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    city: '',
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscribeEmail && subscribeEmail.includes('@')) {
      addEmailSubscription(subscribeEmail);
      setSubscribeEmail('');
      toast.success('Successfully subscribed!');
    } else {
      toast.error('Please enter a valid email');
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactForm.fullName && contactForm.email && contactForm.mobileNumber && contactForm.city) {
      addContactForm(contactForm);
      setContactForm({
        fullName: '',
        email: '',
        mobileNumber: '',
        city: '',
      });
      toast.success('Contact form submitted successfully!');
    } else {
      toast.error('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#3B82F6] text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav className="flex gap-8">
              <a href="#home" className="hover:opacity-80 transition">Home</a>
              <a href="#services" className="hover:opacity-80 transition">Services</a>
              <a href="#projects" className="hover:opacity-80 transition">Projects</a>
              <a href="#testimonials" className="hover:opacity-80 transition">Testimonials</a>
              <a href="#contact" className="hover:opacity-80 transition">Contact</a>
            </nav>
            <div className="flex gap-2">
              <p>Subscribe Us</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Enter Email Address"
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                  className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                />
                <Button type="submit" variant="secondary">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 bg-gradient-to-br from-blue-100 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl mb-6">
                Consultation, Development & Marketing
              </h1>
              <p className="text-xl text-gray-700 mb-6">
                We help businesses grow with our expert consultation, innovative development solutions, and strategic marketing services.
              </p>
              <Button size="lg" className="bg-[#FF6B35] hover:bg-[#FF5722] text-white">
                Get Started
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=300&fit=crop"
                alt="Business meeting"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=300&fit=crop"
                alt="Team collaboration"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
                alt="Team meeting"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl mb-6">About Us</h2>
              <p className="text-gray-700 mb-4">
                We are a team of dedicated professionals committed to delivering excellence in every project. Our comprehensive approach combines strategic thinking, creative solutions, and technical expertise to help you achieve your business goals.
              </p>
              <p className="text-gray-700">
                With years of experience in the industry, we understand what it takes to create successful digital solutions that drive real results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-center mb-12">Our Projects</h2>
          {projects.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <p>No projects available yet. Check back soon!</p>
              <Link to="/admin" className="text-blue-600 hover:underline mt-2 inline-block">
                Go to Admin Panel to add projects
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-2xl mb-3">{project.name}</h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>
                    <Button variant="outline" className="border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white">
                      Read More
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { title: 'Expert Team', description: 'Skilled professionals with years of experience' },
              { title: 'Quality Work', description: 'High-quality deliverables that exceed expectations' },
              { title: 'On-Time Delivery', description: 'We respect deadlines and deliver on time' },
              { title: '24/7 Support', description: 'Round-the-clock support for your peace of mind' },
              { title: 'Affordable Pricing', description: 'Competitive pricing without compromising quality' },
            ].map((item, index) => (
              <div key={index} className="text-center p-6 rounded-lg border border-gray-200 hover:shadow-md transition">
                <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <h3 className="text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Clients Section */}
      <section id="testimonials" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-center mb-12">Happy Clients</h2>
          {clients.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              <p>No client testimonials available yet.</p>
              <Link to="/admin" className="text-blue-600 hover:underline mt-2 inline-block">
                Go to Admin Panel to add clients
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {clients.map((client) => (
                <div key={client.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                  <div className="flex items-center mb-4">
                    <img
                      src={client.image}
                      alt={client.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h3 className="text-xl">{client.name}</h3>
                      <p className="text-sm text-gray-500">{client.designation}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">"{client.description}"</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-[#5B6D8F] to-[#4A5A7A] text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto bg-[#5B6D8F] rounded-2xl p-8 shadow-2xl border border-white/10">
            <h2 className="text-3xl text-center mb-8">Get a Free Consultation</h2>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <Input
                type="text"
                placeholder="Full Name"
                value={contactForm.fullName}
                onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                className="bg-transparent border-2 border-white/30 text-white placeholder:text-white/60 focus:border-white"
              />
              <Input
                type="email"
                placeholder="Enter Email Address"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="bg-transparent border-2 border-white/30 text-white placeholder:text-white/60 focus:border-white"
              />
              <Input
                type="tel"
                placeholder="Mobile Number"
                value={contactForm.mobileNumber}
                onChange={(e) => setContactForm({ ...contactForm, mobileNumber: e.target.value })}
                className="bg-transparent border-2 border-white/30 text-white placeholder:text-white/60 focus:border-white"
              />
              <Input
                type="text"
                placeholder="Area, City"
                value={contactForm.city}
                onChange={(e) => setContactForm({ ...contactForm, city: e.target.value })}
                className="bg-transparent border-2 border-white/30 text-white placeholder:text-white/60 focus:border-white"
              />
              <Button
                type="submit"
                className="w-full bg-[#FF6B35] hover:bg-[#FF5722] text-white"
              >
                Get Quick Quote
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Your Company. All rights reserved.</p>
          <Link to="/admin" className="text-blue-400 hover:underline mt-2 inline-block">
            Admin Panel
          </Link>
        </div>
      </footer>
    </div>
  );
};