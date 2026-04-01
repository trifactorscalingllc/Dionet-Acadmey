/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play } from 'lucide-react';

export default function App() {
  return (
    <>
      {/* Liquid Background Elements */}
      <div className="liquid-blob w-96 h-96 bg-orange-500 top-[-10%] left-[-10%]"></div>
      <div className="liquid-blob w-[500px] h-[500px] bg-yellow-600 bottom-[-10%] right-[-10%]" style={{ animationDelay: '-5s' }}></div>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl px-6 py-3 md:px-8 md:py-4 flex justify-between items-center bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
        {/* Placeholder for Logo */}
        <div className="text-xl md:text-2xl font-bold tracking-tighter gold-text">DIONET ACADEMY</div>
        <a href="#apply" className="cta-button px-6 py-2 md:px-8 md:py-3 rounded-full text-black font-bold text-sm md:text-base inline-block">
          APPLY NOW
        </a>
      </nav>

      {/* HERO SECTION (VSL) */}
      <section className="relative max-w-5xl mx-auto px-6 pt-40 pb-16 text-center">
        {/* Giant Background Text */}
        <div className="absolute inset-0 w-full h-full z-[-1] pointer-events-none select-none opacity-20 overflow-visible">
          <span className="absolute top-[5%] md:top-[10%] left-1/2 -translate-x-1/2 text-[32vw] md:text-[20vw] font-black tracking-[-0.12em] leading-none bg-gradient-to-r from-[#FFD700] to-[#FFA500] bg-clip-text text-transparent blur-[1px]">
            LIMITED
          </span>
          <span className="absolute bottom-[-10%] md:bottom-[-15%] left-1/2 -translate-x-1/2 text-[32vw] md:text-[20vw] font-black tracking-[-0.12em] leading-none bg-gradient-to-r from-[#FFD700] to-[#FFA500] bg-clip-text text-transparent blur-[1px]">
            ACCESS
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold mb-20 leading-tight relative z-10">
          The Blueprint To Make Your First <span className="gold-text">10k+/Month</span>
        </h1>

        {/* Video Placeholder */}
        <div className="video-container glass-card w-full mb-16 overflow-hidden relative mt-8">
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group cursor-pointer">
            {/* Replace this div with an iFrame or Video Tag */}
            <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center pl-1 group-hover:scale-110 transition">
              <Play className="w-10 h-10 text-white fill-current" />
            </div>
          </div>
          {/* Example: <iframe className="w-full h-full" src="YOUR_VIDEO_URL"></iframe> */}
        </div>
      </section>

      {/* Spacer */}
      <div className="w-full py-32 md:py-64"></div>

      {/* TESTIMONIALS SECTION */}
      <section className="relative max-w-6xl mx-auto px-6 pb-32 md:pb-48">
        {/* Background Gradient Blob */}
        <div className="liquid-blob w-[400px] h-[400px] bg-orange-600/40 top-[10%] left-[-20%] pointer-events-none" style={{ animationDelay: '-2s' }}></div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-20 tracking-tight">
          What My <span className="gold-text">Students</span> Have to Say
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="glass-card p-8">
            <div className="flex text-yellow-500 mb-4">★★★★★</div>
            <p className="text-gray-300 italic mb-6">"Before Dionet Academy, I was struggling to close $1k deals. Two weeks in, I closed my first $5k client. The script alone is worth the price."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full mr-4"></div>
              <div>
                <p className="font-bold">Alex R.</p>
                <p className="text-xs text-gray-500">Student</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="glass-card p-8">
            <div className="flex text-yellow-500 mb-4">★★★★★</div>
            <p className="text-gray-300 italic mb-6">"The community and the direct access to Dionet's feedback changed everything. I’ve already made my investment back 3x over."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full mr-4"></div>
              <div>
                <p className="font-bold">Sarah J.</p>
                <p className="text-xs text-gray-500">Student</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="glass-card p-8">
            <div className="flex text-yellow-500 mb-4">★★★★★</div>
            <p className="text-gray-300 italic mb-6">"Finally a course that isn't just theory. Actual live calls, actual feedback, and actual placements. Dionet is the real deal."</p>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gray-700 rounded-full mr-4"></div>
              <div>
                <p className="font-bold">Marcus T.</p>
                <p className="text-xs text-gray-500">Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT DIONET SECTION */}
      <section className="relative max-w-6xl mx-auto px-6 pb-32 md:pb-48">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 md:order-1">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37] to-[#FFA500] rounded-2xl blur-2xl opacity-20"></div>
            {/* Image from ibb.co */}
            <a href="https://ibb.co/cK0H4CQb" target="_blank" rel="noopener noreferrer" className="relative z-10 block">
              <img 
                src="https://i.ibb.co/ZR5PqYxH/dionet.jpg" 
                alt="dionet" 
                className="w-full rounded-2xl border border-white/10 shadow-2xl object-cover aspect-[3/4] md:aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
          
          {/* Text Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              About <span className="gold-text">Dionet</span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                From struggling to make ends meet to mastering the art of high-ticket sales, Dionet has cracked the code to generating consistent, life-changing income.
              </p>
              <p>
                He didn't start with a massive following or a trust fund. He built his success through relentless execution, refining a bulletproof sales framework that works in any market and for any offer.
              </p>
              <p>
                Now, his mission is simple: to equip hungry, driven individuals with the exact blueprint they need to scale to $10k+ per month and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM SECTION */}
      <section id="apply" className="relative max-w-3xl mx-auto px-6 py-32 md:py-48">
        {/* Background Gradient Blob */}
        <div className="liquid-blob w-[500px] h-[500px] bg-[#D4AF37]/20 bottom-[-10%] right-[-20%] pointer-events-none" style={{ animationDelay: '-8s' }}></div>
        
        <div className="glass-card p-10 border-orange-500/30 relative z-10">
          <h2 className="text-3xl font-bold text-center mb-2">Apply for Dionet Academy</h2>
          <p className="text-gray-400 text-center mb-10">Serious applicants only. Limited spots available for the next cohort.</p>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition" placeholder="john@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Why do you want to join Dionet Academy?</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500 transition" placeholder="Tell us about your goals..."></textarea>
            </div>

            <button type="submit" className="cta-button w-full py-4 rounded-lg text-black font-bold text-lg uppercase tracking-widest">
              Submit Application
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 md:py-24 border-t border-white/10 text-center text-gray-500 text-sm">
        <div className="flex justify-center gap-8 mb-8">
          <a href="https://www.instagram.com/_dionet/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFA500] transition uppercase tracking-widest font-semibold">Instagram</a>
          <a href="https://www.tiktok.com/@_dionet" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFA500] transition uppercase tracking-widest font-semibold">TikTok</a>
          <a href="https://www.youtube.com/@Dionet2" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFA500] transition uppercase tracking-widest font-semibold">YouTube</a>
        </div>
        <p>&copy; 2026 All rights reserved.</p>
      </footer>
    </>
  );
}
