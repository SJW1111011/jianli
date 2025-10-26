import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Zap } from 'lucide-react';

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'ethjg123.xin - Personal Portfolio & Web3 Showcase',
      category: 'web3',
      description: 'Professional Web3 frontend developer portfolio featuring modern design, real wallet integration, and comprehensive project showcase.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'TypeScript', 'Vite', 'TailwindCSS', 'Framer Motion', 'Reown SDK'],
      features: ['Real Wallet Connection', 'Responsive Design', 'Modern UI/UX', 'Project Showcase'],
      github: 'https://github.com',
      demo: 'http://www.ethjg123.xin/',
      status: 'Live',
      featured: true
    },
    {
      id: 2,
      title: 'FreeBook - Web Notebook Application',
      category: 'web3',
      description: 'A modern web-based notebook application built with Next.js, featuring real-time editing, cloud sync, and collaborative features.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'TypeScript', 'React', 'TailwindCSS', 'Vercel'],
      features: ['Real-time Editing', 'Cloud Sync', 'Collaborative Notes', 'Modern UI'],
      github: 'https://github.com/SJW1111011/freebook',
      demo: 'https://github.com/SJW1111011/freebook',
      status: 'Live',
      featured: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'text-green-400 bg-green-400/20';
      case 'Beta': return 'text-yellow-400 bg-yellow-400/20';
      case 'Development': return 'text-blue-400 bg-blue-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-dots-pattern opacity-10"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-float"></div>

      {/* Data Stream Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent animate-data-stream"></div>
        <div className="absolute top-40 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent animate-data-stream" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-60 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent animate-data-stream" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-6"
          >
            <span className="text-blue-400 font-medium">Featured Work</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="ai-gradient-text">Project Showcase</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Explore my portfolio of cutting-edge Web3 applications, AI-powered platforms, 
            and innovative blockchain solutions that push the boundaries of what's possible.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                className={`ai-card p-0 overflow-hidden interactive-card group ${
                  project.featured ? 'ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/20' : ''
                }`}
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 overflow-hidden">
                  <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl opacity-20">
                      {project.category === 'defi' && '💰'}
                      {project.category === 'nft' && '🎨'}
                      {project.category === 'web3' && '🌐'}
                      {project.category === 'ai' && '🤖'}
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    {project.featured && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        ⭐ Featured
                      </span>
                    )}
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-4"
                  >
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                    >
                      <Github className="w-5 h-5 text-white" />
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-white" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:ai-gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-gray-500/10 text-gray-400 rounded text-xs">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {project.features.slice(0, 2).map((feature) => (
                      <div key={feature} className="flex items-center space-x-2">
                        <Zap className="w-3 h-3 text-yellow-400" />
                        <span className="text-xs text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="ai-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 ai-gradient-text">Ready to Build Something Amazing?</h3>
            <p className="text-gray-300 mb-6">
              Let's collaborate on your next Web3 project and create innovative solutions that make a difference.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
            >
              Start a Project
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="particle particle-1" style={{ top: '15%', left: '10%' }}></div>
          <div className="particle particle-2" style={{ top: '35%', left: '85%' }}></div>
          <div className="particle particle-3" style={{ top: '65%', left: '15%' }}></div>
          <div className="particle particle-4" style={{ top: '85%', left: '75%' }}></div>
          <div className="particle particle-5" style={{ top: '25%', left: '50%' }}></div>
        </div>
      </div>
    </section>
  );
};

export default Projects;