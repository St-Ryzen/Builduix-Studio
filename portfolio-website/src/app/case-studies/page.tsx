'use client';

import { useState } from 'react';
// Removed unused useEffect import
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CaseStudyPage() {
  const [caseStudy] = useState({
    title: "Project Case Study",
    company: "Growth Co.",
    duration: "10 weeks",
    category: "Restaurant",
    overview: "This custom restaurant platform features an interactive menu with real-time updates, online reservation system, loyalty program integration, and a delivery tracking system.",
    challenge: "Growth Co. needed a modern digital platform to streamline their restaurant operations and enhance customer experience. They were struggling with outdated systems that couldn't handle online orders efficiently and lacked customer engagement features.",
    solution: "We developed a comprehensive restaurant platform that included: an interactive digital menu with real-time inventory updates, an online reservation system with table management, a customer loyalty program with mobile app integration, and a delivery tracking system that provides real-time updates to customers.",
    results: "The solution increased online orders by 75% and improved customer retention. The restaurant saw a 40% increase in repeat customers and reduced operational costs by 25% through automation.",
    testimonial: "The team delivered exactly what we needed on time and on budget. Highly recommended!",
    author: "Emma Rodriguez",
    role: "Marketing Director, Growth Co."
  });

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