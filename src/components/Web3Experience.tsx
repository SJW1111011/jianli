import { motion } from 'framer-motion'
import { Coins, TrendingUp, Users, Shield, Sparkles, Zap, Code, Award } from 'lucide-react'

const Web3Experience = () => {
  const experiences = [
    {
      title: 'Technical Lead at JRBC Blockchain Association',
      company: 'JRBC Blockchain Association',
      period: '2025 - Present',
      description: 'Leading the technical department management and technology roadmap planning, organizing technical sharing and project development activities',
      achievements: [
        'Led technical team to complete multiple Web3 project developments',
        'Organized blockchain technology training and sharing events',
        'Promoted technical cooperation between association and industry enterprises',
        'Mentored new members in learning blockchain development technologies'
      ],
      tech: ['Blockchain Technology', 'Team Management', 'Project Planning', 'Technical Training'],
      gradient: 'from-blue-500 via-purple-500 to-pink-500',
      icon: Users
    },
    {
      title: 'ETHpanda Youth Voyage Program Member',
      company: 'ETHpanda',
      period: '2024',
      description: 'Participated in ETHpanda Youth Voyage Program, deeply learning Ethereum ecosystem and Web3 technology stack',
      achievements: [
        'Completed Ethereum developer certification courses',
        'Participated in development practice of multiple DeFi projects',
        'Engaged in technical exchanges with industry experts',
        'Received mentorship from Web3 industry leaders'
      ],
      tech: ['Ethereum', 'Solidity', 'DeFi', 'Web3.js'],
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      icon: Code
    },
    {
      title: 'Web3 Internship Program Participant',
      company: 'Web3 Internship Program',
      period: '2025',
      description: 'Gained deep understanding of Web3 industry through internship program, participated in actual project development and technical practice',
      achievements: [
        'Participated in frontend development of real Web3 projects',
        'Learned smart contract development and deployment',
        'Mastered various Web3 development tools and frameworks',
        'Accumulated rich project practical experience'
      ],
      tech: ['React', 'TypeScript', 'Smart Contracts', 'dApp Development'],
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      icon: Zap
    },
    {
      title: 'Blockchain Technology Student',
      company: 'University',
      period: '2023 - Present',
      description: 'Systematically learning blockchain technology theory and practice, focusing on Web3 frontend development direction',
      achievements: [
        'Mastered core blockchain technology principles',
        'Completed multiple course projects and practical assignments',
        'Participated in academic research and technological innovation',
        'Maintained excellent academic performance'
      ],
      tech: ['Blockchain Principles', 'Cryptography', 'Distributed Systems', 'Smart Contracts'],
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      icon: Award
    }
  ]

  const stats = [
    { label: 'Learning Experience', value: '2+', icon: TrendingUp, gradient: 'from-blue-500 to-cyan-500' },
    { label: 'Project Participation', value: '5+', icon: Users, gradient: 'from-purple-500 to-pink-500' },
    { label: 'Tech Stack', value: '10+', icon: Coins, gradient: 'from-green-500 to-emerald-500' },
    { label: 'Awards', value: '1', icon: Shield, gradient: 'from-orange-500 to-red-500' },
  ]

  return (
    <section id="web3" className="py-20 bg-dark-800/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full border border-blue-500/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300 font-medium">Web3 Journey</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="ai-gradient-text">Web3 Project Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            My Web3 learning and practical experience, the growth journey from student to technical leader
          </p>
        </motion.div>

        {/* Enhanced Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="ai-card group cursor-pointer min-h-[140px] flex flex-col justify-center"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.gradient} p-3 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="w-full h-full text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors text-center">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm text-center leading-relaxed px-2">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Enhanced Experience List */}
        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="ai-card group relative overflow-hidden"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${experience.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-xl`}></div>
              
              {/* Icon */}
              <div className="absolute top-6 right-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${experience.gradient} p-3 opacity-80`}>
                  <experience.icon className="w-full h-full text-white" />
                </div>
              </div>

              <div className="relative z-10 p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="lg:flex-1 lg:pr-16">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {experience.title}
                    </h3>
                    <div className="flex items-center text-blue-400 mb-2">
                      <span className="font-semibold">{experience.company}</span>
                      <span className="mx-2">•</span>
                      <span>{experience.period}</span>
                    </div>
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {experience.description}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      Key Achievements
                    </h4>
                    <ul className="space-y-3">
                      {experience.achievements.map((achievement, achIndex) => (
                        <motion.li 
                          key={achIndex} 
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: achIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="text-gray-300 text-sm flex items-start group/item"
                        >
                          <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                          <span className="group-hover/item:text-white transition-colors">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {experience.tech.map((tech, techIndex) => (
                        <motion.span
                          key={techIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: techIndex * 0.1 }}
                          viewport={{ once: true }}
                          whileHover={{ scale: 1.1 }}
                          className="px-4 py-2 bg-gradient-to-r from-dark-700 to-dark-600 text-gray-300 rounded-full text-sm border border-gray-700 hover:border-blue-500/50 hover:text-blue-300 transition-all duration-300 cursor-pointer"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Web3Experience