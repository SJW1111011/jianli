import { motion } from 'framer-motion'
import { Trophy, Award, Users, Code, Zap, ExternalLink } from 'lucide-react'

const Hackathons = () => {
  const hackathons = [
    {
      name: 'ETHShenzhen 2025',
      position: '2nd Place 🥈',
      date: '2025',
      project: 'Web3 Innovation App',
      description: 'Independently developed an innovative Web3 application as a personal project that received high recognition from judges and the community',
      tech: ['React', 'Solidity', 'Ethers.js', 'IPFS'],
      prize: '2nd Place',
      link: 'http://www.ethjg123.xin/',
      status: 'completed'
    },
    {
      name: 'ETHShanghai 2025',
      position: 'Participant',
      date: '2025',
      project: 'DeFi Protocol Development',
      description: 'Participated in DeFi protocol development, focusing on frontend user experience optimization',
      tech: ['TypeScript', 'Web3.js', 'Wagmi', 'TailwindCSS'],
      prize: 'Participation Award',
      link: 'http://www.ethjg123.xin/',
      status: 'completed'
    },
    {
      name: 'Web3 Internship Program',
      position: 'Participant',
      date: '2025',
      project: 'Blockchain Application Practice',
      description: 'Deeply learned Web3 technology stack through internship program, participated in multiple real project development',
      tech: ['React', 'Viem', 'RainbowKit', 'Framer Motion'],
      prize: 'Completion Certificate',
      link: 'http://www.ethjg123.xin/',
      status: 'completed'
    }
  ]

  const stats = [
    { label: 'Hackathons Participated', value: '3', icon: Trophy },
    { label: 'Award-winning Projects', value: '1', icon: Award },
    { label: 'Tech Stack', value: '10+', icon: Code },
    { label: 'Project Experience', value: '2+ Years', icon: Zap },
  ]

  return (
    <section id="hackathons" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Hackathon Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Repeatedly awarded in top global hackathons, demonstrating innovation and rapid development capabilities
          </p>
        </motion.div>

        {/* Stats */}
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
              className="glass-effect rounded-xl p-6 text-center hover-glow"
            >
              <stat.icon className="w-8 h-8 text-primary-400 mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hackathon Projects */}
        <div className="space-y-8">
          {hackathons.map((hackathon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">{hackathon.name}</h4>
                  <p className="text-blue-400 font-semibold">{hackathon.position}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-sm">{hackathon.date}</p>
                  <p className="text-green-400 font-semibold">{hackathon.prize}</p>
                </div>
              </div>

              <div className="mb-4">
                <h5 className="text-lg font-semibold text-white mb-2">{hackathon.project}</h5>
                <p className="text-gray-300 leading-relaxed">{hackathon.description}</p>
              </div>

              <div className="mb-4">
                <h6 className="text-sm font-semibold text-gray-400 mb-2">Tech Stack</h6>
                <div className="flex flex-wrap gap-2">
                  {hackathon.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm border border-blue-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${hackathon.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <span className="text-sm text-gray-400">
                    {hackathon.status === 'completed' ? 'Completed' : 'In Progress'}
                  </span>
                </div>
                <a
                  href={hackathon.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="text-sm">View Project</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hackathon Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glass-effect rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Hackathon Insights</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-3 text-primary-400">Rapid Iteration</h4>
                <p className="text-gray-300 text-sm leading-relaxed text-center">
                  Quickly validate ideas within limited time, agile development capability from MVP to complete product
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-3 text-primary-400">Team Collaboration</h4>
                <p className="text-gray-300 text-sm leading-relaxed text-center">
                  Efficient collaboration with designers, backend engineers, and product managers, leveraging each other's strengths
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-3 text-primary-400">Innovation Mindset</h4>
                <p className="text-gray-300 text-sm leading-relaxed text-center">
                  Breaking out of traditional thinking frameworks, exploring innovative application scenarios for Web3 technology
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hackathons