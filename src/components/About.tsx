import { motion } from 'framer-motion';
import { Code, Palette, Zap, Brain, Cpu, Network } from 'lucide-react';

const About = () => {
  const skills = [
    { icon: Code, name: 'Frontend Development', level: 95 },
    { icon: Brain, name: 'AI Integration', level: 88 },
    { icon: Network, name: 'Web3 Development', level: 92 },
    { icon: Palette, name: 'UI/UX Design', level: 85 },
    { icon: Zap, name: 'Performance Optimization', level: 90 },
    { icon: Cpu, name: 'System Architecture', level: 87 }
  ];

  const achievements = [
    { number: '15+', label: 'Projects Completed', icon: '🚀' },
    { number: '2+', label: 'Years Experience', icon: '⏰' },
    { number: '5+', label: 'Web3 DApps', icon: '🔗' },
    { number: '100%', label: 'Client Satisfaction', icon: '⭐' }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
      
      {/* Neural Network Background */}
      <div className="neural-network">
        <div className="neural-node" style={{ top: '20%', left: '10%' }}></div>
        <div className="neural-node" style={{ top: '60%', left: '20%' }}></div>
        <div className="neural-node" style={{ top: '40%', left: '80%' }}></div>
        <div className="neural-node" style={{ top: '70%', left: '90%' }}></div>
        <div className="neural-connection" style={{ top: '30%', left: '15%', width: '60%', transform: 'rotate(15deg)' }}></div>
        <div className="neural-connection" style={{ top: '65%', left: '25%', width: '50%', transform: 'rotate(-10deg)' }}></div>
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
            <span className="text-blue-400 font-medium">About Me</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="ai-gradient-text">Crafting Digital Experiences</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Passionate frontend developer specializing in cutting-edge Web3 technologies and AI-powered applications. 
            I transform complex ideas into intuitive, beautiful, and performant user experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="ai-card p-8 interactive-card">
              <h3 className="text-2xl font-bold mb-4 text-white">My Journey</h3>
              <div className="space-y-4 text-gray-300">
                <p>
                  Started as a curious developer exploring the intersection of traditional web development 
                  and emerging technologies. My passion for creating seamless user experiences led me to 
                  specialize in React, TypeScript, and modern frontend architectures.
                </p>
                <p>
                  The rise of Web3 and AI opened new frontiers for innovation. I've dedicated myself to 
                  mastering blockchain integration, smart contract interactions, and AI-powered interfaces 
                  that push the boundaries of what's possible on the web.
                </p>
                <p>
                  Today, I combine technical expertise with creative vision to build applications that 
                  not only function flawlessly but also inspire and delight users in the decentralized future.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="ai-card p-6 text-center interactive-card"
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <div className="text-2xl font-bold ai-gradient-text mb-1">
                    {achievement.number}
                  </div>
                  <div className="text-sm text-gray-400">{achievement.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="ai-card p-8">
              <h3 className="text-2xl font-bold mb-6 text-white">Core Expertise</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                            <Icon className="w-5 h-5 text-blue-400" />
                          </div>
                          <span className="font-medium text-white">{skill.name}</span>
                        </div>
                        <span className="text-blue-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="relative h-2 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        />
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse-glow rounded-full"></div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Tech Philosophy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="ai-card p-6 interactive-card"
            >
              <h4 className="text-lg font-bold mb-3 ai-gradient-text">Philosophy</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                "Code is poetry, design is art, and user experience is the bridge between 
                human needs and technological possibilities. Every line of code should serve 
                a purpose, every pixel should have meaning."
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="particle particle-1" style={{ top: '10%', left: '20%' }}></div>
          <div className="particle particle-2" style={{ top: '30%', left: '80%' }}></div>
          <div className="particle particle-3" style={{ top: '60%', left: '10%' }}></div>
          <div className="particle particle-4" style={{ top: '80%', left: '70%' }}></div>
          <div className="particle particle-5" style={{ top: '20%', left: '60%' }}></div>
        </div>
      </div>
    </section>
  );
};

export default About;