'use client';

import Link from 'next/link';
// Removed unused motion import

export default function TechStartCaseStudy() {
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
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">Corporate</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">8 Weeks</span>
              <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm">B2B SaaS</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bodoni-text">
              TechStart Inc. Corporate Website
            </h1>
            
            <p className="text-xl text-text-secondary mb-8 max-w-3xl">
              Professional website redesign to establish credibility and showcase complex SaaS product 
              that increased demo requests by 150% and improved lead quality.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">150%</h3>
                <p className="text-text-secondary">Increase in demo requests</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">40%</h3>
                <p className="text-text-secondary">Improvement in lead quality</p>
              </div>
              <div className="bg-background p-6 rounded-xl border border-muted">
                <h3 className="text-2xl font-bold text-accent mb-2">35%</h3>
                <p className="text-text-secondary">Reduction in bounce rate</p>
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
                  TechStart Inc., a rapidly growing SaaS company, needed a professional website 
                  that would establish credibility with enterprise clients and clearly communicate 
                  the value of their complex software solution.
                </p>
                
                <p className="text-text-secondary mb-4">
                  Their previous website failed to effectively showcase their product capabilities 
                  and suffered from poor user experience, resulting in low conversion rates and 
                  difficulty closing enterprise deals.
                </p>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">The Challenge</h3>
                <p className="text-text-secondary mb-4">
                  TechStart faced several critical business challenges:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Need to establish credibility with Fortune 500 companies</li>
                  <li>Complex product difficult to explain through website copy</li>
                  <li>Poor user experience leading to high bounce rates</li>
                  <li>Ineffective lead generation and low-quality inquiries</li>
                  <li>Lack of social proof and case studies</li>
                </ul>
                
                <h3 className="text-2xl font-bold mt-8 mb-4">Our Approach</h3>
                <p className="text-text-secondary mb-4">
                  We developed a strategic approach to address these challenges:
                </p>
                <ul className="text-text-secondary mb-4 space-y-2">
                  <li>Extensive stakeholder interviews to understand product value</li>
                  <li>User journey mapping to identify pain points</li>
                  <li>Competitive analysis of enterprise SaaS websites</li>
                  <li>Content strategy focused on benefits over features</li>
                  <li>Integration of interactive product demos</li>
                  <li>Implementation of robust analytics and lead capture</li>
                </ul>
              </div>
            </div>
            
            <div>
              <div className="bg-surface p-6 rounded-xl border border-muted sticky top-24">
                <h3 className="text-xl font-bold mb-4">Project Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-text-secondary">Client</h4>
                    <p>TechStart Inc.</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Industry</h4>
                    <p>Enterprise SaaS</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Services</h4>
                    <p>Corporate Website Design, Web Development, Content Strategy</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Timeline</h4>
                    <p>8 weeks</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-text-secondary">Technologies</h4>
                    <p>Next.js, Tailwind CSS, HubSpot Integration, Three.js</p>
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
              <h3 className="text-xl font-bold mb-4">Credibility-Focused Design</h3>
              <p className="text-text-secondary mb-4">
                We created a sophisticated, professional design that positions TechStart as 
                an industry leader. The clean aesthetic with strategic use of color and 
                whitespace conveys trustworthiness and expertise.
              </p>
              <p className="text-text-secondary">
                Custom illustrations and carefully curated imagery reinforce the brand&#39;s 
                innovative yet reliable positioning.
              </p>
            </div>
            
            <div className="bg-surface p-8 rounded-xl border border-muted">
              <h3 className="text-xl font-bold mb-4">Interactive Product Showcase</h3>
              <p className="text-text-secondary mb-4">
                Our solution features interactive product demos that allow potential customers 
                to experience the software&#39;s value without requiring a sales call.
              </p>
              <p className="text-text-secondary">
                We implemented 3D visualizations and guided tours to simplify complex 
                functionality and demonstrate ROI potential.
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
                  <h4 className="font-bold mb-1">Value-First Messaging</h4>
                  <p className="text-text-secondary text-sm">Clear communication of business outcomes rather than technical features</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Interactive Product Demos</h4>
                  <p className="text-text-secondary text-sm">Self-guided tours that showcase key functionality</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Enterprise Social Proof</h4>
                  <p className="text-text-secondary text-sm">Customer logos, testimonials, and detailed case studies</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-4 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Robust Lead Capture</h4>
                  <p className="text-text-secondary text-sm">Strategic CTAs with progressive profiling forms</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results & Impact */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 bodoni-text">Results & Impact</h2>
          
          <div className="bg-gradient-to-r from-accent to-accent-alt rounded-2xl p-8 text-white mb-12">
            <h3 className="text-2xl font-bold mb-4">Transformative Results</h3>
            <p className="mb-6 max-w-3xl">
              The new website dramatically improved TechStart&#39;s ability to attract and convert 
              high-quality enterprise leads, directly contributing to their growth trajectory.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">150%</h4>
                <p>Increase in demo requests</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">40%</h4>
                <p>Improvement in lead quality</p>
              </div>
              <div className="bg-white/10 p-6 rounded-xl">
                <h4 className="text-3xl font-bold mb-2">35%</h4>
                <p>Reduction in bounce rate</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
              <div className="bg-surface p-6 rounded-xl border border-muted">
                <p className="text-text-secondary italic mb-4">
                  &quot;Buildix Studio completely transformed how we engage with potential customers. 
                  The new website has been instrumental in helping us close several enterprise 
                  deals that would have been impossible with our old site. The interactive demos 
                  are game-changers.&quot;
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mr-3">
                    <span className="font-bold">SJ</span>
                  </div>
                  <div>
                    <p className="font-bold">Sarah Johnson</p>
                    <p className="text-text-secondary text-sm">CEO, TechStart Inc.</p>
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
                    <span className="font-bold">150% increase</span> in qualified demo requests
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">40% improvement</span> in lead quality scores
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">35% reduction</span> in website bounce rate
                  </p>
                </div>
                
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-text-secondary">
                    <span className="font-bold">Featured</span> in 3 industry publications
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
              <p className="text-text-secondary">Growth Co. Restaurant Platform</p>
            </div>
            <Link 
              href="/case-studies/growth-co"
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