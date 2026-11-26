

import { Briefcase, Code, User } from 'lucide-react'
import React from 'react'
import { motion } from 'framer-motion'

const AboutSection = ({ onContact }) => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {""}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Software Engineer &amp; Systems Builder
            </h3>
            <p className="text-muted-foreground">
              Software Engineering undergraduate at SLIIT with enterprise internship experience at Atlato Pty Ltd.
              I specialize in architecting scalable microservices, event-driven pipelines (Kafka, RabbitMQ), and high-performance full-stack web applications.
            </p>
            <p className="text-muted-foreground">
              Passionate about clean architecture, database design, and cloud deployments. Always eager to build dependable software solutions for challenging engineering problems.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a onClick={e => { e.preventDefault(); onContact() }} href="#contact" className="cosmic-button">
                Get In Touch
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 inline-flex items-center justify-center gap-1.5">
                View Resume ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 280, damping: 20 }} className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>Web Development</h4>
                  <p className='text-muted-foreground'>
                    Creating responsive websites and web applications with modern frameworks
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 280, damping: 20 }} className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>UI/UX Design</h4>
                  <p className='text-muted-foreground'>
                    Designing intuitive user interfaces and seamless user experiences
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 280, damping: 20 }} className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className='text-left'>
                  <h4 className='font-semibold text-lg'>Project Management</h4>
                  <p className='text-muted-foreground'>
                    Leading projects from conception to completion with agile methodologies.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
