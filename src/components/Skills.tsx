import { motion } from 'framer-motion'
import { Code, Palette, Database, Zap, Shield, Globe } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Frontend Development',
      color: 'text-blue-400',
      skills: [
        { name: 'React/Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Vue.js', level: 85 },
        { name: 'JavaScript ES6+', level: 95 },
      ]
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      color: 'text-purple-400',
      skills: [
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Styled Components', level: 85 },
        { name: 'Framer Motion', level: 80 },
        { name: 'Figma', level: 75 },
      ]
    },
    {
      icon: Database,
      title: 'Web3 Technology',
      color: 'text-green-400',
      skills: [
        { name: 'Ethereum/Solidity', level: 90 },
        { name: 'Web3.js/Ethers.js', level: 95 },
        { name: 'Wagmi/RainbowKit', level: 85 },
        { name: 'IPFS', level: 80 },
      ]
    },
    {
      icon: Zap,
      title: 'Blockchain Ecosystem',
      color: 'text-yellow-400',
      skills: [
        { name: 'DeFi Protocols', level: 85 },
        { name: 'NFT Standards', level: 90 },
        { name: 'Layer2 Solutions', level: 80 },
        { name: 'Cross-chain', level: 75 },
      ]
    },
    {
      icon: Shield,
      title: 'Development Tools',
      color: 'text-red-400',
      skills: [
        { name: 'Git/GitHub', level: 95 },
        { name: 'Docker', level: 80 },
        { name: 'Hardhat/Truffle', level: 85 },
        { name: 'Jest/Cypress', level: 80 },
      ]
    },
    {
      icon: Globe,
      title: 'Multi-chain Development',
      color: 'text-cyan-400',
      skills: [
        { name: 'Ethereum', level: 95 },
        { name: 'Polygon', level: 85 },
        { name: 'Solana', level: 80 },
        { name: 'Arbitrum/Optimism', level: 85 },
      ]
    }
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mastering modern frontend development and Web3 technology stack, with full-stack blockchain application development capabilities
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-6 hover-glow"
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center mr-4`}>
                  <category.icon className={`w-6 h-6 ${category.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05), duration: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-primary-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-primary-500 to-primary-400 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) + 0.2, duration: 0.8 }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-center gradient-text">Core Advantages</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Fast Learning',
                  description: 'Ability to quickly master new technologies and frameworks, adapting to the rapidly changing Web3 ecosystem'
                },
                {
                  title: 'User Experience',
                  description: 'Focus on user experience design, making complex Web3 operations simple and easy to use'
                },
                {
                  title: 'Security Awareness',
                  description: 'Deep understanding of blockchain security, writing secure and reliable frontend code'
                },
                {
                  title: 'Team Collaboration',
                  description: 'Excellent team collaboration skills, able to work efficiently with backend and smart contract developers'
                }
              ].map((advantage, index) => (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <h4 className="text-lg font-semibold mb-2 text-primary-400">
                    {advantage.title}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {advantage.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills