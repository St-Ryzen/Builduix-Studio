'use client';

import Link from 'next/link';
// Removed unused motion import

export default function ArtisanBakeryCaseStudy() {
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
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">E-Commerce</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">6 Weeks</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">Small Business</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bodoni-text">
              Artisan Bakery E-Commerce Redesign
            </h1>
            
            <p className="text-xl text-text-secondary mb-8 max-w-3xl">
              Complete website overhaul for a local bakery with integrated online ordering system 
              that increased online orders by 65% and reduced bounce rate by 40%.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">65%</h3>
                <p className="text-text-secondary">Increase in online orders</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">40%</h3>
                <p className="text-text-secondary">Reduction in bounce rate</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">3x</h3>
                <p className="text-text-secondary">Faster checkout process</p>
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
                  Artisan Bakery, a beloved local bakery with three physical locations, approached 
                  us to modernize their outdated website. Their existing site was difficult to 
                  navigate on mobile devices, had a clunky ordering process, and failed to showcase 
                  their artisanal products effectively.
                </p>
                
                <p className="text-text-secondary mb-4">
                  Our goal was to create a beautiful, responsive website that would not only 
                  showcase their products but also streamline their online ordering process, 
                  ultimately driving more sales and improving customer experience.
                </p>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">The Challenge</h3>
                <p className="text-text-secondary mb-4">
                  The client faced several critical challenges:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Outdated website with poor mobile experience</li>
                  <li>Clunky online ordering system causing cart abandonment</li>
                  <li>Low conversion rates from website visitors to customers</li>
                  <li>Inability to showcase seasonal products effectively</li>
                  <li>Lack of integrated payment processing</li>
                </ul>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">Our Approach</h3>
                <p className="text-text-secondary mb-4">
                  We took a comprehensive approach to solving these challenges:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Conducted extensive user research and competitor analysis</li>
                  <li>Designed a mobile-first responsive interface</li>
                  <li>Implemented an intuitive product browsing experience</li>
                  <li>Created a streamlined checkout with multiple payment options</li>
                  <li>Integrated real-time inventory management</li>
                  <li>Added seasonal promotion features</li>
                </ul>
              </div>
            </div>
            
            <div>
              <div className="bg-surface p-6 rounded-xl border border-muted sticky top-24">
                <h3 className="text-xl font-bold mb-4">Project Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-text-secondary">Client</h4>
                    <p>Artisan Bakery</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Industry</h4>
                    <p>Food & Beverage</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Services</h4>
                    <p>E-Commerce Design, Web Development, SEO Optimization</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Timeline</h4>
                    <p>6 weeks</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Technologies</h4>
                    <p>Next.js, Tailwind CSS, Stripe API, Shopify Integration</p>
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
              <h3 className="text-xl font-bold mb-4">Modern Responsive Design</h3>
              <p className="text-text-secondary mb-4">
                We created a visually appealing design that highlights the bakery&#39;s artisanal 
                products with high-quality photography and an elegant color scheme that 
                reflects their brand identity.
              </p>
              <p className="text-text-secondary">
                The mobile-first approach ensures seamless experience across all devices, 
                with special attention to touch interactions and easy navigation.
              </p>
            </div>
            
            <div className="bg-surface p-8 rounded-xl border border-muted">
              <h3 className="text-xl font-bold mb-4">Streamlined Ordering System</h3>
              <p className="text-text-secondary mb-4">
                Our custom-built ordering system allows customers to easily browse products, 
                customize their orders, and complete purchases in just a few clicks.
              </p>
              <p className="text-text-secondary">
                We integrated multiple payment options including credit cards, digital wallets, 
                and buy-now-pay-later services to accommodate all customer preferences.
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
                  <h4 className="font-bold mb-1">Product Showcase</h4>
                  <p className="text-text-secondary text-sm">Beautiful galleries with detailed product information and seasonal highlights</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Real-time Inventory</h4>
                  <p className="text-text-secondary text-sm">Automatic updates to prevent ordering unavailable items</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Order Customization</h4>
                  <p className="text-text-secondary text-sm">Options for special requests, dietary restrictions, and customizations</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Multiple Pickup Times</h4>
                  <p className="text-text-secondary text-sm">Flexible scheduling with real-time availability</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Impact */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 bodoni-text">Results & Impact</h2>
          
          <div className="bg-gradient-to-r from-accent to-accent-alt rounded-2xl p-8 text-white mb-12">
            <h3 className="text-2xl font-bold mb-4">Measurable Success</h3>
            <p className="mb-6 max-w-3xl">
              Within three months of launch, Artisan Bakery saw dramatic improvements in their 
              online business metrics, directly impacting their bottom line.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">65%</h4>
                <p>Increased online orders</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">40%</h4>
                <p>Reduced bounce rate</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">3x</h4>
                <p>Faster checkout process</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
              <div className="bg-surface p-6 rounded-xl border border-muted">
                <p className="text-text-secondary italic mb-4">
                  &quot;Buildix Studio completely transformed our online presence. Our new website 
                  has made it so much easier for customers to order online, and we&#39;ve seen 
                  a significant increase in sales. The team was professional, responsive, and 
                  delivered exactly what we needed.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mr-3">
                    <span className="font-bold">MC</span>
                  </div>
                  <div>
                    <p className="font-bold">Michael Chen</p>
                    <p className="text-text-secondary text-sm">Owner, Artisan Bakery</p>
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
                    <span className="font-bold">65% increase</span> in online orders within the first quarter
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">40% reduction</span> in website bounce rate
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">3x faster</span> checkout completion rate
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">95% customer satisfaction</span> with new ordering experience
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
              <p className="text-text-secondary">TechStart Inc. Corporate Website</p>
            </div>
            <Link 
              href="/case-studies/techstart"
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