'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  ShieldCheckIcon,
  ClockIcon,
  CurrencyDollarIcon,
  DocumentCheckIcon,
  StarIcon
} from '@heroicons/react/24/outline';

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const features = [
    {
      icon: ClockIcon,
      title: 'Quick Approval',
      description: 'Get approved in under 10 minutes with our AI-powered risk assessment'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Safe',
      description: 'Bank-grade security with 256-bit encryption for all your data'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Best Rates',
      description: 'Competitive interest rates starting from 10.5% per annum'
    },
    {
      icon: DocumentCheckIcon,
      title: 'Minimal Documentation',
      description: 'Just upload basic documents and get started with your application'
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      content: 'Got my loan approved in just 8 minutes! The process was incredibly smooth.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      content: 'Best rates in the market and transparent process. Highly recommended!',
      rating: 5
    },
    {
      name: 'Amit Patel',
      role: 'Entrepreneur',
      content: 'The AI-driven verification saved me so much time. Excellent service!',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-mifin-primary mt-1.5">MiFin</h1>
              <span className="ml-2 text-sm text-gray-500">Smart Loans</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 hover:text-mifin-primary transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-mifin-primary transition-colors">How it Works</a>
              <a href="#testimonials" className="text-gray-700 hover:text-mifin-primary transition-colors">Reviews</a>
            </nav>
            <Link
              href="/loan"
              className="bg-white border-2 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:text-white"
              style={{ 
                borderColor: '#2F4CDD', 
                color: '#2F4CDD'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2F4CDD';
                e.currentTarget.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#2F4CDD';
              }}
            >
              Apply Now
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={isMounted ? { opacity: 0, y: 20 } : false}
              animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-mifin-heading-primary mb-6">
                Smart Loans,
                <span className="text-mifin-primary"> Instant Approval</span>
              </h1>
              <p className="text-xl text-mifin-content mb-8 max-w-3xl mx-auto">
                Experience the future of lending with our AI-driven loan application process. 
                Get approved in minutes, not days, with competitive rates and minimal documentation.
              </p>
            </motion.div>

            <motion.div
              initial={isMounted ? { opacity: 0, y: 20 } : false}
              animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <Link
                href="/loan"
                className="bg-white border-2 font-medium text-lg px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                style={{ 
                  borderColor: '#2F4CDD', 
                  color: '#2F4CDD'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#2F4CDD';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#2F4CDD';
                }}
              >
                Start Your Application →
              </Link>
              <button className="text-mifin-primary hover:text-blue-700 font-medium text-lg px-8 py-4 transition-colors">
                Learn More
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={isMounted ? { opacity: 0, y: 20 } : false}
              animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-mifin-primary">10.5%</div>
                <div className="text-sm text-mifin-content">Starting Rate</div>
              </div>
              <div className="w-px h-12 bg-gray-300 mx-auto hidden md:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-mifin-primary">10 min</div>
                <div className="text-sm text-mifin-content">Quick Approval</div>
              </div>
              <div className="w-px h-12 bg-gray-300 mx-auto hidden md:block"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-mifin-primary">50K+</div>
                <div className="text-sm text-mifin-content">Happy Customers</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-mifin-heading-primary mb-4">
              Why Choose MiFin?
            </h2>
            <p className="text-xl text-mifin-content max-w-2xl mx-auto">
              Experience the most advanced loan application process with cutting-edge technology and customer-first approach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={isMounted ? { opacity: 0, y: 20 } : false}
                animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 rounded-lg border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <feature.icon className="w-12 h-12 text-mifin-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-mifin-heading-secondary mb-2">
                  {feature.title}
                </h3>
                <p className="text-mifin-content text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-mifin-heading-primary mb-4">
              How It Works
            </h2>
            <p className="text-xl text-mifin-content max-w-2xl mx-auto">
              Get your loan approved in just 3 simple steps with our AI-powered process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Fill Application',
                description: 'Complete our smart form with basic details and upload required documents'
              },
              {
                step: '02',
                title: 'AI Verification',
                description: 'Our AI instantly verifies your documents and assesses your eligibility'
              },
              {
                step: '03',
                title: 'Get Approved',
                description: 'Receive instant approval and get funds transferred to your account'
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={isMounted ? { opacity: 0, y: 20 } : false}
                animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-mifin-primary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-mifin-heading-secondary mb-2">
                  {step.title}
                </h3>
                <p className="text-mifin-content">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-mifin-heading-primary mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-mifin-content max-w-2xl mx-auto">
              Join thousands of satisfied customers who chose MiFin for their loan needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={isMounted ? { opacity: 0, y: 20 } : false}
                animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-lg"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-mifin-content mb-4 italic">
                  {testimonial.content.replace(/"/g, "&quot;")}
                </p>
                <div>
                  <div className="font-semibold text-mifin-heading-secondary">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-mifin-content">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-mifin-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={isMounted ? { opacity: 0, y: 20 } : false}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Your Loan?
            </h2>
            <p className="text-xl text-mifin-content max-w-2xl mx-auto mb-8">
              Join thousands of customers who trust MiFin for their financial needs. 
              Start your application today and get approved in minutes.
            </p>
            <Link
              href="/loan"
              className="bg-white hover:bg-gray-300 text-mifin-primary font-medium text-lg px-8 py-4 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 inline-block"
            >
              Apply for Loan Now →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">MiFin</h3>
              <p className="text-gray-400">
                Smart loans with AI-powered approval process. 
                Your trusted financial partner.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Personal Loans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Business Loans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Home Loans</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MiFin. All rights reserved. Built with ❤️ for better financial access.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}