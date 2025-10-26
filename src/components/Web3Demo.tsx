import { motion } from 'framer-motion';
import { Shield, Zap, Globe, TrendingUp, Activity, Sparkles, Wallet, AlertCircle, LucideIcon } from 'lucide-react';
import WalletConnect from './WalletConnect';

interface DemoFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  status: string;
  statusColor: string;
}

export default function Web3Demo() {
  const demoFeatures: DemoFeature[] = [
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Decentralized security based on blockchain technology',
      color: 'from-green-500 to-emerald-500',
      status: 'Active',
      statusColor: 'text-green-400'
    },
    {
      icon: Zap,
      title: 'Fast Transactions',
      description: 'Millisecond-level transaction confirmation for ultimate user experience',
      color: 'from-yellow-500 to-orange-500',
      status: 'Optimizing',
      statusColor: 'text-yellow-400'
    },
    {
      icon: Globe,
      title: 'Global Connectivity',
      description: 'Cross-chain protocol support, connecting multiple blockchain networks',
      color: 'from-cyan-500 to-blue-500',
      status: 'Connecting',
      statusColor: 'text-blue-400'
    },
    {
      icon: TrendingUp,
      title: 'Value Growth',
      description: 'DeFi ecosystem that keeps your assets growing continuously',
      color: 'from-purple-500 to-pink-500',
      status: 'Growing',
      statusColor: 'text-purple-400'
    }
  ];

  return (
    <section id="demo" className="py-20 bg-dark-900/50 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-green-500/20 rounded-full blur-3xl"></div>
      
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
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full border border-purple-500/30 mb-6"
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-300 font-medium">Interactive Demo</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="ai-gradient-text">Web3 Technology Demo</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the core features of modern Web3 applications, showcasing seamless frontend-blockchain integration
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Wallet Connection Panel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <WalletConnect />
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {demoFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="ai-card p-6 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <h4 className="text-white font-semibold mb-2 group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-400 text-sm mb-3 leading-relaxed">
                  {feature.description}
                </p>
                <div className={`text-xs font-medium ${feature.statusColor}`}>
                  {feature.status}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Technical Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">
              <span className="ai-gradient-text">Technical Features Showcase</span>
            </h3>
            <p className="text-gray-400">Core technology implementation of modern Web3 frontend development</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Smart Contract Integration',
                description: 'Secure interaction with smart contracts using ethers.js',
                icon: Shield,
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Real-time State Management',
                description: 'Responsive state management based on React Hooks',
                icon: Activity,
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Multi-wallet Support',
                description: 'Compatible with mainstream wallets like MetaMask, WalletConnect',
                icon: Wallet,
                gradient: 'from-green-500 to-emerald-500'
              },
              {
                title: 'Gas Fee Optimization',
                description: 'Smart estimation and batch operations to reduce transaction costs',
                icon: Zap,
                gradient: 'from-yellow-500 to-orange-500'
              },
              {
                title: 'Error Handling',
                description: 'Comprehensive error catching and user-friendly prompts',
                icon: AlertCircle,
                gradient: 'from-red-500 to-pink-500'
              },
              {
                title: 'Cross-chain Support',
                description: 'Seamless switching between multiple blockchain networks',
                icon: Globe,
                gradient: 'from-indigo-500 to-purple-500'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="ai-card p-6 group cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.gradient} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-full h-full text-white" />
                </div>
                <h4 className="text-lg font-semibold mb-2 text-white group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}