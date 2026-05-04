/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DealsSlider from './components/DealsSlider';
import PopularItems from './components/PopularItems';
import Features from './components/Features';
import MenuPreview from './components/MenuPreview';
import AppDownload from './components/AppDownload';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-orange-600 selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <DealsSlider />
        <PopularItems />
        <Features />
        <MenuPreview />
        <AppDownload />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
