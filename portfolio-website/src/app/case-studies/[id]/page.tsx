'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface CaseStudy {
  title: string;
  company: string;
  duration: string;
  category: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string;
  testimonial: string;
  author: string;
  role: string;
}

export default function CaseStudyDetailPage() {
  const params = useParams<{ id: string }>();
  const [caseStudy, setCaseStudy] = useState<CaseStudy | null>(null);
  
  useEffect(() => {
    // Simulate fetching data based on ID
    // In a real app, you would fetch from an API or CMS
    const mockCaseStudies: Record<string, CaseStudy> = {
      'artisan-bakery': {
        title: "E-Commerce Redesign",
        company: "Artisan Bakery",
        duration: "6 weeks",
        category: "E-Commerce",
        overview: "Complete website overhaul for a local bakery with integrated online ordering system.",
        challenge: "Artisan Bakery needed a modern e-commerce platform to handle their growing online orders and improve customer experience. Their previous website was outdated and couldn't handle the volume of orders during peak times.",
        solution: "We developed a custom e-commerce platform with real-time inventory management, integrated payment processing, and a mobile-responsive design. The solution included a user-friendly interface for customers and an efficient backend for bakery staff.",
        results: "The new platform increased mobile conversions by 45% and reduced order processing time by 30%. Customer satisfaction scores improved significantly, and the bakery saw a 35% increase in online revenue.",
        testimonial: "Buildix Studio transformed our online presence. Our new website has increased our leads by 150%.",
        author: "Sarah Johnson",
        role: "CEO, Artisan Bakery"
      },
      'techstart': {
        title: "Corporate Website",
        company: "TechStart Inc.",
        duration: "8 weeks",
        category: "Corporate",
        overview: "Professional website redesign to establish credibility and showcase complex SaaS product.",
        challenge: "TechStart needed a professional website that could effectively communicate their complex SaaS offering to potential clients. Their previous site lacked clear value propositions and had a confusing navigation structure.",
        solution: "We created a modern, professional website with interactive demos, detailed feature explanations, and a streamlined conversion funnel. The design focused on establishing credibility and making the product easy to understand.",
        results: "The new website improved lead generation by 60% and reduced bounce rate by 40%. User engagement with product features increased significantly, and the sales team reported higher quality leads.",
        testimonial: "Professional, responsive, and creative. Our website now truly represents our brand.",
        author: "Michael Chen",
        role: "Owner, TechStart Inc."
      },
      'growth-co': {
        title: "Restaurant Platform",
        company: "Growth Co.",
        duration: "10 weeks",
        category: "Restaurant",
        overview: "Custom restaurant website with integrated menu and real-time online ordering system.",
        challenge: "Growth Co. needed a modern digital platform to streamline their restaurant operations and enhance customer experience. They were struggling with outdated systems that couldn't handle online orders efficiently.",
        solution: "We developed a comprehensive restaurant platform with an interactive digital menu, online reservation system, customer loyalty program, and delivery tracking system with real-time updates.",
        results: "The solution increased online orders by 75% and improved customer retention. The restaurant saw a 40% increase in repeat customers and reduced operational costs by 25% through automation.",
        testimonial: "The team delivered exactly what we needed on time and on budget. Highly recommended!",
        author: "Emma Rodriguez",
        role: "Marketing Director, Growth Co."
      }
    };
    
    const study = mockCaseStudies[params?.id] || mockCaseStudies['growth-co'];
    setCaseStudy(study);
  }, [params?.id]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading case study...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link 
            href="/#features" 
            className="inline-flex items-center text-accent hover:underline mb-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Back to Portfolio
          </Link>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bodoni-text">{caseStudy.title}</h1>
          <p className="text-xl text-text-secondary mb-6">{caseStudy.company}</p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-surface rounded-lg px-4 py-2">
              <span className="text-text-secondary text-sm">Duration</span>
              <p className="font-medium">{caseStudy.duration}</p>
            </div>
            <div className="bg-surface rounded-lg px-4 py-2">
              <span className="text-text-secondary text-sm">Category</span>
              <p className="font-medium">{caseStudy.category}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-surface rounded-xl p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4">Overview</h2>
              <p className="text-text-secondary">{caseStudy.overview}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface rounded-xl p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4">The Challenge</h2>
              <p className="text-text-secondary">{caseStudy.challenge}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-surface rounded-xl p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4">Our Solution</h2>
              <p className="text-text-secondary">{caseStudy.solution}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-surface rounded-xl p-6"
            >
              <h2 className="text-2xl font-bold mb-4">Results</h2>
              <p className="text-text-secondary mb-4">{caseStudy.results}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-background rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-accent">75%</p>
                  <p className="text-sm text-text-secondary">Increase in online orders</p>
                </div>
                <div className="bg-background rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-accent">40%</p>
                  <p className="text-sm text-text-secondary">Increase in repeat customers</p>
                </div>
                <div className="bg-background rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-accent">25%</p>
                  <p className="text-sm text-text-secondary">Reduction in operational costs</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface rounded-xl p-6 mb-8"
            >
              <h2 className="text-2xl font-bold mb-4">Client Testimonial</h2>
              <div className="border-l-4 border-accent pl-4 py-2">
                <p className="text-text-secondary italic mb-4">&quot;{caseStudy.testimonial}&quot;</p>
                <p className="font-bold">{caseStudy.author}</p>
                <p className="text-text-secondary text-sm">{caseStudy.role}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-br from-accent to-accent-alt rounded-xl p-6 text-white"
            >
              <h2 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h2>
              <p className="mb-6">Let&#39;s discuss how we can help transform your business with a custom digital solution.</p>
              <Link 
                href="/#contact" 
                className="bg-white text-accent font-bold rounded-2xl px-6 py-3 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform text-center block"
              >
                Get in Touch
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}