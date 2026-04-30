import React from 'react';

const Home = () => {
  return (
    <div className="bg-gray-900 text-white">
      <header className="py-8">
        <nav className="flex justify-between container mx-auto">
          <h1 className="text-3xl font-bold">Rahul Fitness Coach</h1>
          <ul className="flex space-x-6">
            <li><a href="#about" className="hover:text-secondary">About</a></li>
            <li><a href="#training-programs" className="hover:text-secondary">Training Programs</a></li>
            <li><a href="#client-transformations" className="hover:text-secondary">Client Transformations</a></li>
            <li><a href="#pricing-plans" className="hover:text-secondary">Pricing Plans</a></li>
            <li><a href="#contact" className="hover:text-secondary">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="hero" className="h-screen flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url('/placeholders/hero-bg.svg')" }}>
        <h2 className="text-5xl font-bold">Transform Your Body with Rahul</h2>
      </section>

      <section id="about" className="py-20 container mx-auto">
        <h3 className="text-4xl font-semibold mb-10">About Trainer</h3>
        <p className="text-lg mb-6">Rahul is a certified fitness trainer with over a decade of experience in transforming lives through personalized training programs.</p>
        <p className="text-lg">His philosophy emphasizes strength, endurance, and holistic well-being.</p>
      </section>

      <section id="training-programs" className="py-20 bg-gray-800">
        <h3 className="text-4xl font-semibold mb-10 text-center">Training Programs</h3>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-gray-700 p-6 rounded-lg">
            <h4 className="text-2xl font-bold">Program Overview</h4>
            <p>Detailed description of various training programs tailored for diverse fitness levels.</p>
          </div>
          {/* Repeat for more programs */}
        </div>
      </section>

      <section id="client-transformations" className="py-20">
        <h3 className="text-4xl font-semibold mb-10 text-center">Client Transformations</h3>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-gray-700 p-6 rounded-lg">
            <h4 className="text-2xl font-bold">Before & After</h4>
            <img src="/placeholders/transformation.svg" alt="Client Transformation" className="w-full" />
          </div>
          {/* Repeat for more transformations */}
        </div>
      </section>

      <section id="pricing-plans" className="py-20 bg-gray-800">
        <h3 className="text-4xl font-semibold mb-10 text-center">Pricing Plans</h3>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-gray-700 p-6 rounded-lg">
            <h4 className="text-2xl font-bold">Individual Plans</h4>
            <p>Customized one-on-one training sessions designed around your goals.</p>
          </div>
          {/* Repeat for more pricing options */}
        </div>
      </section>

      <section id="contact" className="py-20">
        <h3 className="text-4xl font-semibold mb-10 text-center">Contact</h3>
        <form className="container mx-auto max-w-md bg-gray-700 p-6 rounded-lg">
          <input type="text" placeholder="Your Name" className="w-full p-2 mb-4" />
          <input type="email" placeholder="Your Email" className="w-full p-2 mb-4" />
          <textarea placeholder="Your Message" className="w-full p-2 mb-4"></textarea>
          <button type="submit" className="w-full bg-secondary py-2 rounded text-white">Send Message</button>
        </form>
        <div className="text-center mt-10">
          <p>Follow me on social media:</p>
          <a href="#" className="hover:text-secondary">Instagram</a>
          <span className="mx-2">|</span>
          <a href="#" className="hover:text-secondary">Facebook</a>
        </div>
      </section>

      <footer className="py-10 bg-gray-900 text-center">
        <p>&copy; 2023 Rahul Fitness Coach. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;