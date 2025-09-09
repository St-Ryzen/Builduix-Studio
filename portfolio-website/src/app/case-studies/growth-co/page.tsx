'use client';

import Link from 'next/link';
// Removed unused motion import

export default function GrowthCoCaseStudy() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        {/* Back to Portfolio */}
        <div className="mb-8">
          <Link 
            href="/#portfolio" 
            className="text-accent hover:underline flex items-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Portfolio
          </Link>
        </div>

        {/* Hero Section */}
        <section className="mb-16">
          <div className="bg-surface rounded-2xl p-8 border border-muted">
            <div className="flex flex-wrap gap-4 mb-6">
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">Restaurant</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">10 Weeks</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">E-Commerce</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bodoni-text">
              Growth Co. Restaurant Platform
            </h1>
            
            <p className="text-xl text-text-secondary mb-8 max-w-3xl">
              Custom restaurant website with integrated menu and real-time online ordering system 
              that increased online orders by 200% and reduced staff workload.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">200%</h3>
                <p className="text-text-secondary">Increase in online orders</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">60%</h3>
                <p className="text-text-secondary">Reduction in staff workload</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">4.8/5</h3>
                <p className="text-text-secondary">Customer satisfaction rating</p>
              </div>
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold mb-6 bodoni-text">Project Overview</h2>
              
              <div className="prose prose-invert max-w-none">
                <p className="text-text-secondary mb-4">
                  Growth Co., a fast-casual restaurant chain with five locations, needed a 
                  comprehensive digital solution to handle their growing online demand. 
                  Their previous website was outdated and their ordering process was entirely 
                  manual, causing bottlenecks during peak hours.
                </p>
                
                <p className="text-text-secondary mb-4">
                  The restaurant required an integrated platform that would seamlessly 
                  connect their menu, online ordering, and in-house operations to improve 
                  efficiency and customer satisfaction.
                </p>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">The Challenge</h3>
                <p className="text-text-secondary mb-4">
                  Growth Co. was facing significant operational challenges:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Manual order processing causing errors and delays</li>
                  <li>Outdated menu system with no online presence</li>
                  <li>Increasing customer demand for digital ordering options</li>
                  <li>Staff overwhelmed during peak ordering times</li>
                  <li>Inability to track order history and customer preferences</li>
                </ul>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">Our Approach</h3>
                <p className="text-text-secondary mb-4">
                  We developed a holistic solution that would transform their entire 
                  digital ordering ecosystem:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Comprehensive discovery phase with staff and customer interviews</li>
                  <li>Real-time menu management system with inventory integration</li>
                  <li>Mobile-responsive ordering platform with location services</li>
                  <li>Staff dashboard for order management and preparation tracking</li>
                  <li>Customer accounts with order history and preference saving</li>
                  <li>Analytics dashboard for business insights and optimization</li>
                </ul>
              </div>
            </div>
            
            <div>
              <div className="bg-surface p-6 rounded-xl border border-muted sticky top-24">
                <h3 className="text-xl font-bold mb-4">Project Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-text-secondary">Client</h4>
                    <p>Growth Co.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Industry</h4>
                    <p>Restaurant & Hospitality</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Services</h4>
                    <p>Restaurant Website, E-Commerce Platform, Custom Development</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Timeline</h4>
                    <p>10 weeks</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Technologies</h4>
                    <p>Next.js, Node.js, MongoDB, Stripe API, Twilio SMS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Solution */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 bodoni-text">The Solution</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-surface p-8 rounded-xl border border-muted">
              <h3 className="text-xl font-bold mb-4">Integrated Ordering Platform</h3>
              <p className="text-text-secondary mb-4">
                We created a seamless ordering experience that allows customers to browse 
                the menu, customize their orders, and choose from multiple fulfillment 
                options including pickup, delivery, and dine-in.
              </p>
              <p className="text-text-secondary">
                The platform integrates with the restaurant&#39;s POS system to ensure real-time 
                inventory updates and order synchronization across all locations.
              </p>
            </div>
            
            <div className="bg-surface p-8 rounded-xl border border-muted">
              <h3 className="text-xl font-bold mb-4">Staff Operations Dashboard</h3>
              <p className="text-text-secondary mb-4">
                Our custom staff dashboard provides real-time order tracking, preparation 
                timers, and fulfillment status updates. This system significantly reduces 
                miscommunication and improves kitchen efficiency.
              </p>
              <p className="text-text-secondary">
                The dashboard also includes analytics tools that help management optimize 
                staffing and menu offerings based on demand patterns.
              </p>
            </div>
          </div>
          
          <div className="bg-surface rounded-2xl p-8 border border-muted">
            <h3 className="text-xl font-bold mb-4">Key Features Implemented</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Real-time Menu Management</h4>
                  <p className="text-text-secondary text-sm">Instant updates across all channels when menu items change</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Multi-location Support</h4>
                  <p className="text-text-secondary text-sm">Seamless ordering across all restaurant locations</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Customer Accounts</h4>
                  <p className="text-text-secondary text-sm">Order history, saved preferences, and loyalty rewards</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Staff Operations Dashboard</h4>
                  <p className="text-text-secondary text-sm">Real-time order tracking and preparation management</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Impact */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 bodoni-text">Results & Impact</h2>
          
          <div className="bg-gradient-to-r from-accent to-accent-alt rounded-2xl p-8 text-white mb-12">
            <h3 className="text-2xl font-bold mb-4">Operational Transformation</h3>
            <p className="mb-6 max-w-3xl">
              The integrated platform fundamentally transformed Growth Co.&#39;s operations, 
              enabling them to scale efficiently while dramatically improving customer 
              satisfaction and staff productivity.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">200%</h4>
                <p>Increase in online orders</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">60%</h4>
                <p>Reduction in staff workload</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">4.8/5</h4>
                <p>Customer satisfaction rating</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
              <div className="bg-surface p-6 rounded-xl border border-muted">
                <p className="text-text-secondary italic mb-4">
                  &quot;This platform has been a game-changer for our business. We&#39;ve been able 
                  to handle twice the volume with the same staff, and our customers love 
                  the convenience. The Buildix Studio team understood our needs perfectly 
                  and delivered beyond our expectations.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mr-3">
                    <span className="font-bold">ER</span>
                  </div>
                  <div>
                    <p className="font-bold">Emma Rodriguez</p>
                    <p className="text-text-secondary text-sm">Marketing Director, Growth Co.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-4">Key Outcomes</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">200% increase</span> in online orders within the first month
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">60% reduction</span> in staff time spent on order processing
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">4.8/5 average</span> customer satisfaction rating
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">99.9% uptime</span> and zero order processing errors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <section className="py-16 border-t border-muted">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold bodoni-text">Next Case Study</h3>
              <p className="text-text-secondary">Artisan Bakery E-Commerce Redesign</p>
            </div>
            <Link 
              href="/case-studies/artisan-bakery"
              className="bg-accent text-white rounded-2xl px-6 py-3 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform font-medium"
            >
              View Project
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}