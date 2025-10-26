import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, Sparkles, Zap, Code, Database } from 'lucide-react'

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Dynamic background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10"></div>
        <div className="grid-background"></div>
      </div>
      
      {/* Floating particle effects */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{
              y: [null, -100, -200],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-6"
          >
            <span className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 text-sm font-medium border border-blue-500/30 backdrop-blur-sm">
              <Zap className="w-4 h-4 mr-2 animate-pulse" />
              Applying for OG Web3 Frontend Engineer
              <Code className="w-4 h-4 ml-2" />
            </span>
          </motion.div>

          {/* Main title - Enhanced gradient effect */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <span className="ai-gradient-text">AWen</span>
          </motion.h1>

          <motion.h2
            className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Web3 Frontend Engineer
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Technical Lead at JRBC Blockchain Association | ETHpanda Youth Voyage Program Member | Blockchain Technology Student
          </motion.p>

          {/* Skills tag cloud */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {['React', 'TypeScript', 'Solidity', 'Web3.js', 'DeFi', 'NFT'].map((skill, index) => (
              <motion.span
                key={skill}
                className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full text-sm border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* Statistics data - Redesigned */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-12 max-w-4xl mx-auto px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.div 
              className="ai-card group p-4 sm:p-6 text-center min-h-[100px] sm:min-h-[120px] flex flex-col justify-center"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">2+</div>
              <div className="text-gray-300 group-hover:text-white transition-colors text-xs sm:text-sm leading-tight">experience in the Web3 industry</div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-30 group-hover:opacity-60 transition-opacity">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
              </div>
            </motion.div>
            
            <motion.div 
              className="ai-card group p-4 sm:p-6 text-center min-h-[100px] sm:min-h-[120px] flex flex-col justify-center"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">5+</div>
              <div className="text-gray-300 group-hover:text-white transition-colors text-xs sm:text-sm leading-tight">Web3 Projects</div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-30 group-hover:opacity-60 transition-opacity">
                <Code className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
              </div>
            </motion.div>
            
            <motion.div 
              className="ai-card group p-4 sm:p-6 text-center min-h-[100px] sm:min-h-[120px] flex flex-col justify-center sm:col-span-2 md:col-span-1"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">2+</div>
              <div className="text-gray-300 group-hover:text-white transition-colors text-xs sm:text-sm leading-tight">Front-end development experience</div>
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-30 group-hover:opacity-60 transition-opacity">
                <Database className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.a
              href="#projects"
              className="px-8 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 hover-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
              <ExternalLink className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#contact"
              className="px-8 py-3 border border-primary-500 text-primary-400 hover:bg-primary-500/10 rounded-lg font-semibold transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex flex-col items-center justify-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-6">
              {[
                { icon: Github, href: 'https://github.com/SJW1111011/', label: 'GitHub' },
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Mail, href: '#contact', label: 'Email' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-3 glass-effect rounded-full hover:bg-primary-500/20 transition-all duration-300 hover-glow"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  title={social.label}
                >
                  <social.icon className="w-5 h-5 text-primary-400" />
                </motion.a>
              ))}
            </div>
            
            {/* Scroll Indicator */}
            <motion.div
              className="-mt-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.div
                className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center items-start"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="w-1 h-3 bg-primary-500 rounded-full mt-2"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero