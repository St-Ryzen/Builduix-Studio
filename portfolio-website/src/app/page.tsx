'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

interface Service {
  title: string;
  desc: string;
}

interface Testimonial {
  author: string;
  role: string;
  quote: string;
  avatar: string;
}

interface FAQItem {
  q: string;
  a: string;
}

interface FAQGroup {
  title: string;
  items: FAQItem[];
}

interface Project {
  id: number;
  title: string;
  description: string;
  weeks: string;
  category: string;
  initials: string;
  company: string;
  details: string;
}

function Home() {
  const [count, setCount] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  useEffect(() => {
    // Animate the count-up effect for "100+ projects"
    const target = 100;
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, []);

  // Toggle FAQ accordion
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Services data
  const services: Service[] = [
    {
      title: "Custom Website Design",
      desc: "Beautiful, responsive websites tailored to your brand and business goals."
    },
    {
      title: "E-Commerce Solutions",
      desc: "Powerful online stores with seamless shopping experiences."
    },
    {
      title: "SEO Optimization",
      desc: "Improve your visibility and rank higher on search engines."
    },
    {
      title: "Website Maintenance",
      desc: "Ongoing support and updates to keep your site running smoothly."
    },
    {
      title: "Content Management",
      desc: "Easy-to-use systems for updating your website content."
    },
    {
      title: "Performance Optimization",
      desc: "Fast-loading websites optimized for the best user experience."
    }
  ];

  // Testimonials data
  const testimonials: Testimonial[] = [
    {
      author: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      quote: "Buildix Studio transformed our online presence. Our new website has increased our leads by 150%.",
      avatar: "placeholder.jpg"
    },
    {
      author: "Michael Chen",
      role: "Owner, Artisan Bakery",
      quote: "The team delivered exactly what we needed on time and on budget. Highly recommended!",
      avatar: "placeholder.jpg"
    },
    {
      author: "Emma Rodriguez",
      role: "Marketing Director, Growth Co.",
      quote: "Professional, responsive, and creative. Our website now truly represents our brand.",
      avatar: "placeholder.jpg"
    }
  ];

  // FAQ data
  const faqGroups: FAQGroup[] = [
    {
      title: "Services",
      items: [
        {
          q: "How long does it take to build a website?",
          a: "Most projects take 4-8 weeks depending on complexity. We'll provide a timeline after discussing your specific needs."
        },
        {
          q: "Do you provide website hosting?",
          a: "Yes, we offer hosting services to ensure your website runs smoothly and securely."
        },
        {
          q: "Will my website be mobile-friendly?",
          a: "Absolutely. All our websites are fully responsive and optimized for all devices."
        },
        {
          q: "Do you offer ongoing support?",
          a: "Yes, we provide maintenance packages to keep your website updated and secure."
        }
      ]
    },
    {
      title: "Pricing",
      items: [
        {
          q: "How much does a website cost?",
          a: "Our websites start at $2,500. Pricing depends on your specific requirements. Contact us for a custom quote."
        },
        {
          q: "Do you require payment upfront?",
          a: "We typically require a 50% deposit to begin work, with the balance due upon completion."
        },
        {
          q: "Are there any ongoing costs?",
          a: "Yes, there are annual costs for hosting and domain registration, typically $200-400 per year."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="py-16 md:py-24" aria-labelledby="hero-heading">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Text Content */}
            <motion.div 
              className="md:w-1/2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.h1 
                id="hero-heading" 
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight bodoni-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Buildix Studio
              </motion.h1>
              <motion.p 
                className="mt-4 text-2xl text-accent bodoni-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Professional Web Design for Businesses
              </motion.p>
              
              <p className="mt-6 text-xl text-text-secondary">
                Creating stunning websites that drive results for businesses. 
                We&apos;ve successfully delivered <span className="text-accent font-bold">{count}+</span> projects.
              </p>
              
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <motion.button 
                  className="bg-accent text-white rounded-2xl px-6 py-3 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform font-medium focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get a Quote
                </motion.button>
                <motion.button 
                  className="border border-muted text-foreground rounded-2xl px-6 py-3 hover:bg-surface transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  View Portfolio
                </motion.button>
              </div>
            </motion.div>
            
            {/* Media Content */}
            <motion.div 
              className="md:w-1/2 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-surface border border-muted group" role="img" aria-label="Web design showcase">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-text-secondary">Web Design Showcase</p>
                  </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-accent/20 group-hover:scale-125 transition-transform duration-300"></div>
                <div className="absolute bottom-4 left-4 w-8 h-8 rounded-full bg-accent/20 group-hover:scale-125 transition-transform duration-300"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Services Section */}
      <section id="why-us" className="py-16 md:py-24 bg-surface" aria-labelledby="services-heading">
        <div className="container mx-auto px-4">
          <motion.h2 
            id="services-heading"
            className="text-3xl md:text-4xl font-bold text-center mb-16 bodoni-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>
          
          <div className="grid grid-cols-responsive-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index} 
                className="bg-background rounded-xl p-6 border border-muted hover:translate-y-[-8px] hover:shadow-soft hover:shadow-accent/30 transition-all duration-300 group relative overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.03,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-accent-alt/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:bg-accent-alt transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-text-secondary">
                    {service.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Portfolio Section */}
      <section id="features" className="py-16 md:py-24" aria-labelledby="portfolio-heading">
        <div className="container mx-auto px-4">
          <motion.h2 
            id="portfolio-heading"
            className="text-3xl md:text-4xl font-bold text-center mb-16 bodoni-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Featured Projects
          </motion.h2>
          
          {/* Manual scrolling carousel with arrows */}
          <div className="overflow-hidden py-4">
            <PortfolioCarousel />
          </div>
          
          <div className="text-center mt-12">
            <motion.button
            className="bg-accent text-white rounded-2xl px-6 py-3 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform font-medium focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            whileTap={{ scale: 0.95 }}
          >
              View Full Portfolio
            </motion.button>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section id="creators-gallery" className="py-16 md:py-24 bg-surface" aria-labelledby="testimonials-heading">
        <div className="container mx-auto px-4">
          <motion.h2 
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold text-center mb-16 bodoni-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            What Our Clients Say
          </motion.h2>
          
          <div className="grid grid-cols-responsive-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index} 
                className="bg-background rounded-xl p-6 border border-muted hover:-rotate-1 transition-transform duration-300 group relative overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10,
                  rotate: 0,
                  boxShadow: "0 8px 30px rgba(157, 92, 255, 0.2)",
                  transition: { duration: 0.3 }
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-accent-alt/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                <div className="relative">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mr-4" aria-hidden="true">
                      <span className="text-white font-bold">{testimonial.author.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-bold">{testimonial.author}</h3>
                      <p className="text-text-secondary text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-lg italic">&quot;{testimonial.quote}&quot;</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-16 md:py-24" aria-labelledby="about-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Profile Image with 3D Floating Effect and Spin Animation */}
            <motion.div 
              className="md:col-span-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="relative perspective-1000">
                <motion.div 
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-muted shadow-2xl"
                  style={{ 
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{
                    rotateY: 360, // 360-degree 3D spin animation (left to right)
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <div className="absolute inset-0 bg-black/20 z-10"></div>
                  <Image 
                    src="/images/profile.jpg" 
                    alt="Your Name - Founder of Buildix Studio" 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  {/* Floating card shadow effect */}
                  <div className="absolute -bottom-4 -right-4 w-full h-full bg-black/10 rounded-2xl blur-xl"></div>
                </motion.div>
              </div>
            </motion.div>
            
            {/* About Content */}
            <motion.div 
              className="md:col-span-1 flex flex-col justify-center"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 id="about-heading" className="text-3xl md:text-4xl font-bold mb-6 bodoni-text">
                About Buildix Studio
              </h2>
              <p className="text-text-secondary mb-4">
                We&apos;re a passionate team of web designers and developers dedicated to creating 
                exceptional digital experiences for businesses of all sizes.
              </p>
              <p className="text-text-secondary mb-4">
                Our approach combines creative design with technical expertise to build websites 
                that not only look great but also drive real business results.
              </p>
              <p className="text-text-secondary">
                With years of experience in the industry, we understand what it takes to create 
                a successful online presence that stands out from the competition.
              </p>
              
              <div className="mt-8 grid grid-cols-2 gap-4">
                <motion.div 
                  className="flex items-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Custom Design</span>
                </motion.div>
                <motion.div 
                  className="flex items-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Responsive Layouts</span>
                </motion.div>
                <motion.div 
                  className="flex items-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>SEO Optimized</span>
                </motion.div>
                <motion.div 
                  className="flex items-center"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span>Fast Loading</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-surface" aria-labelledby="faq-heading">
        <div className="container mx-auto px-4">
          <motion.h2 
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold text-center mb-16 bodoni-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          
          <div className="max-w-3xl mx-auto">
            {faqGroups.map((group, groupIndex) => (
              <motion.div 
                key={groupIndex} 
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: groupIndex * 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6">{group.title}</h3>
                
                <div className="space-y-4">
                  {group.items.map((item, itemIndex) => {
                    const index = groupIndex * 100 + itemIndex;
                    return (
                      <motion.div 
                        key={itemIndex} 
                        className="bg-background rounded-xl border border-muted overflow-hidden transition-all duration-300 group"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: itemIndex * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ 
                          boxShadow: "0 8px 30px rgba(157, 92, 255, 0.2)",
                          translateY: -2,
                          transition: { duration: 0.3 }
                        }}
                      >
                        <button
                          className="flex justify-between items-center w-full p-6 text-left focus:outline-none rounded-t-xl group-hover:bg-surface transition-colors duration-300 cursor-pointer"
                          onClick={() => toggleFaq(index)}
                          aria-expanded={openFaqIndex === index}
                        >
                          <h4 className="text-lg font-medium">{item.q}</h4>
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className={`h-5 w-5 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`}
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>
                        
                        <div 
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                          }`}
                        >
                          <div className="p-6 pt-0 border-t border-muted">
                            <p className="text-text-secondary">{item.a}</p>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Contact CTA Section */}
      <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-accent to-accent-alt" aria-labelledby="contact-heading">
        <div className="container mx-auto px-4 text-center">
          <motion.h2 
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold text-white mb-8 bodonis-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Ready to Build Your Website?
          </motion.h2>
          <motion.p 
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Let&apos;s discuss your project and create a website that drives results for your business.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="bg-white text-accent font-bold rounded-2xl px-8 py-4 shadow-soft hover:translate-y-[-1px] hover:scale-[1.01] transition-transform text-lg focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Today
            </motion.button>
            <motion.button
              className="bg-transparent border-2 border-white text-white font-bold rounded-2xl px-8 py-4 hover:bg-white/10 transition-colors text-lg focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Call
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

const PortfolioCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Redesign",
      description: "Complete website overhaul for a local bakery with integrated online ordering system.",
      weeks: "6 weeks",
      category: "E-Commerce",
      initials: "AB",
      company: "Artisan Bakery",
      details: "This project involved a complete redesign of the Artisan Bakery website, including a custom e-commerce platform with real-time inventory management, integrated payment processing, and a mobile-responsive design that increased mobile conversions by 45%."
    },
    {
      id: 2,
      title: "Corporate Website",
      description: "Professional website redesign to establish credibility and showcase complex SaaS product.",
      weeks: "8 weeks",
      category: "Corporate",
      initials: "TS",
      company: "TechStart",
      details: "We created a modern, professional website for TechStart that effectively communicated their complex SaaS offering through interactive demos, detailed feature explanations, and a streamlined conversion funnel that improved lead generation by 60%."
    },
    {
      id: 3,
      title: "Restaurant Platform",
      description: "Custom restaurant website with integrated menu and real-time online ordering system.",
      weeks: "10 weeks",
      category: "Restaurant",
      initials: "GC",
      company: "Growth Co",
      details: "This custom restaurant platform features an interactive menu with real-time updates, online reservation system, loyalty program integration, and a delivery tracking system. The solution increased online orders by 75% and improved customer retention."
    },
    {
      id: 4,
      title: "Health & Wellness Site",
      description: "Modern website for a wellness center with appointment booking and health resources.",
      weeks: "7 weeks",
      category: "Health",
      initials: "HW",
      company: "Health Wellness",
      details: "We designed a calming, user-friendly website for Health & Wellness Center that includes an integrated appointment booking system, blog for health articles, and a member portal for accessing wellness resources. The new site increased appointment bookings by 40%."
    },
    {
      id: 5,
      title: "Real Estate Portal",
      description: "Comprehensive property listing platform with virtual tours and market analytics.",
      weeks: "12 weeks",
      category: "Real Estate",
      initials: "RE",
      company: "Prime Realty",
      details: "This real estate platform features advanced property search, virtual 3D tours, market trend analytics, and agent-client communication tools. The solution streamlined property discovery for clients and provided agents with powerful marketing tools, resulting in 30% faster sales cycles."
    },
    {
      id: 6,
      title: "Educational Platform",
      description: "Interactive learning management system for online courses and student engagement.",
      weeks: "14 weeks",
      category: "Education",
      initials: "EP",
      company: "EduTech",
      details: "We developed a comprehensive learning platform with video lessons, interactive quizzes, progress tracking, and discussion forums. The system supports multiple user roles and integrates with popular educational tools. Student engagement increased by 65% after implementation."
    },
    {
      id: 7,
      title: "Fashion E-Commerce",
      description: "Stylish online store for a fashion brand with personalized recommendations.",
      weeks: "9 weeks",
      category: "Fashion",
      initials: "FB",
      company: "Fashion Boutique",
      details: "This visually stunning e-commerce site features high-quality product photography, personalized recommendations using AI, virtual try-on technology, and seamless checkout. The platform increased average order value by 25% and reduced cart abandonment by 35%."
    },
    {
      id: 8,
      title: "Financial Services Site",
      description: "Secure portal for financial planning tools and client management.",
      weeks: "11 weeks",
      category: "Finance",
      initials: "FS",
      company: "FinSecure",
      details: "We built a secure, compliant website with financial calculators, portfolio tracking, appointment scheduling, and client portal. The solution improved client onboarding efficiency by 50% and enhanced data security with bank-level encryption."
    }
  ];
  
  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };
  
  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };
  
  const handleFlip = (id: number) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };
  
  // Scroll to the current project
  useEffect(() => {
    if (carouselRef.current) {
      // Calculate the width of one card plus gap
      const cardWidth = 320 + 24; // 320px card width + 24px gap
      const translateX = -currentIndex * cardWidth;
      carouselRef.current.style.transform = `translateX(${translateX}px)`;
    }
  }, [currentIndex]);
  
  return (
    <div className="relative py-4" style={{ overflow: 'hidden' }}>
      {/* Left Arrow */}
      <button 
        onClick={prevProject}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-surface/80 hover:bg-surface rounded-full p-2 shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent carousel-arrow cursor-pointer"
        aria-label="Previous project"
        style={{ border: 'none' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      {/* Carousel Container */}
      <div className="overflow-hidden px-12" style={{ position: 'relative' }}>
        <div 
          ref={carouselRef}
          className="flex gap-6"
          style={{ 
            transition: 'transform 0.5s ease-in-out',
            width: `${projects.length * (320 + 24)}px`,
            display: 'flex'
          }}
        >
        {projects.map((project) => (
          <div 
            key={project.id}
            className="flex-shrink-0 w-80 h-96 perspective-1000"
            style={{ padding: '8px', position: 'relative' }}
          >
            <div 
              className={`relative w-full h-full transform-style-3d transition-transform duration-700 ease-in-out flip-card ${flippedCards[project.id] ? 'rotate-y-180' : ''}`}
              onClick={() => handleFlip(project.id)}
            >
              {/* Front of card */}
              <div className="absolute inset-0 w-full h-full backface-hidden flip-card-front" style={{ margin: '-4px' }}>
                <motion.div 
                  className="w-full h-full bg-surface rounded-xl overflow-hidden border border-muted cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent-alt/10 opacity-0 transition-opacity duration-300 rounded-xl"></div>
                  <div className="relative w-full h-2/3 bg-gradient-to-br from-accent to-accent-alt flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">{project.initials}</span>
                      </div>
                      <p className="text-white/80">{project.company}</p>
                    </div>
                  </div>
                  <div className="p-6 h-1/3 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-text-secondary text-sm mb-3">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex justify-between text-xs text-text-secondary">
                      <span>{project.weeks}</span>
                      <span>{project.category}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Back of card */}
              <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 flip-card-back" style={{ margin: '-4px' }}>
                <motion.div 
                  className="w-full h-full bg-surface rounded-xl overflow-hidden border border-muted flex flex-col justify-between p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-accent">{project.title}</h3>
                    <p className="text-text-secondary text-sm mb-4">
                      {project.details}
                    </p>
                  </div>
                  <div className="mt-auto">
                    <Link href={`/case-studies/${project.company.toLowerCase().replace(/\s+/g, '-')}`} className="text-accent hover:underline font-medium text-sm">
                      View Full Case Study →
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
      
      {/* Right Arrow */}
      <button 
        onClick={nextProject}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-surface/80 hover:bg-surface rounded-full p-2 shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent carousel-arrow cursor-pointer"
        aria-label="Next project"
        style={{ border: 'none' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default Home;