import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Copy, ExternalLink, AlertCircle, CheckCircle, Loader } from 'lucide-react';
import { ethers } from 'ethers';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string | null;
  networkName: string;
  chainId: number | null;
}

export default function WalletConnect() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    networkName: 'Unknown',
    chainId: null
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  // 检查是否已连接钱包
  useEffect(() => {
    checkConnection();
    
    // 监听账户变化
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  const checkConnection = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          const balance = await provider.getBalance(address);
          const network = await provider.getNetwork();
          
          setWalletState({
            isConnected: true,
            address,
            balance: ethers.formatEther(balance),
            networkName: getNetworkName(Number(network.chainId)),
            chainId: Number(network.chainId)
          });
        }
      }
    } catch (error) {
      console.error('检查连接失败:', error);
    }
  };

  const handleAccountsChanged = (accounts: string[]) => {
    if (accounts.length === 0) {
      // 用户断开连接
      setWalletState({
        isConnected: false,
        address: null,
        balance: null,
        networkName: 'Unknown',
        chainId: null
      });
    } else {
      // 账户切换
      checkConnection();
    }
  };

  const handleChainChanged = () => {
    // 网络切换时重新检查连接
    checkConnection();
  };

  const getNetworkName = (chainId: number): string => {
    const networks: { [key: number]: string } = {
      1: 'Ethereum Mainnet',
      11155111: 'Sepolia Testnet',
      137: 'Polygon Mainnet',
      80001: 'Polygon Mumbai',
      56: 'BSC Mainnet',
      97: 'BSC Testnet'
    };
    return networks[chainId] || `Chain ID: ${chainId}`;
  };

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError('请安装 MetaMask 或其他以太坊钱包');
      return;
    }

    setIsConnecting(true);
    setError(null);

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      
      // 请求连接钱包
      await provider.send('eth_requestAccounts', []);
      
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const balance = await provider.getBalance(address);
      const network = await provider.getNetwork();

      setWalletState({
        isConnected: true,
        address,
        balance: ethers.formatEther(balance),
        networkName: getNetworkName(Number(network.chainId)),
        chainId: Number(network.chainId)
      });

    } catch (error: any) {
      console.error('连接钱包失败:', error);
      if (error.code === 4001) {
        setError('用户拒绝连接钱包');
      } else {
        setError('连接钱包失败，请重试');
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWalletState({
      isConnected: false,
      address: null,
      balance: null,
      networkName: 'Unknown',
      chainId: null
    });
  };

  const copyAddress = async () => {
    if (walletState.address) {
      try {
        await navigator.clipboard.writeText(walletState.address);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      } catch (error) {
        console.error('复制地址失败:', error);
      }
    }
  };

  const openEtherscan = () => {
    if (walletState.address && walletState.chainId) {
      let baseUrl = 'https://etherscan.io';
      
      switch (walletState.chainId) {
        case 11155111:
          baseUrl = 'https://sepolia.etherscan.io';
          break;
        case 137:
          baseUrl = 'https://polygonscan.com';
          break;
        case 80001:
          baseUrl = 'https://mumbai.polygonscan.com';
          break;
        case 56:
          baseUrl = 'https://bscscan.com';
          break;
        case 97:
          baseUrl = 'https://testnet.bscscan.com';
          break;
      }
      
      window.open(`${baseUrl}/address/${walletState.address}`, '_blank');
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const formatBalance = (balance: string) => {
    return parseFloat(balance).toFixed(4);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="ai-card p-6 max-w-md mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 p-2">
          <Wallet className="w-full h-full text-white" />
        </div>
        <h3 className="text-xl font-bold text-white">Wallet Connection</h3>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 p-3 mb-4 bg-red-500/10 border border-red-500/20 rounded-lg"
        >
          <AlertCircle className="w-4 h-4 text-red-400" />
          <span className="text-red-400 text-sm">{error}</span>
        </motion.div>
      )}

      {!walletState.isConnected ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={connectWallet}
          disabled={isConnecting}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isConnecting ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Connecting...
            </>
          ) : (
            <>
              <Wallet className="w-4 h-4" />
              Connect Wallet
            </>
          )}
        </motion.button>
      ) : (
        <div className="space-y-4">
          {/* 网络信息 */}
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Network</span>
              <span className="text-white text-sm font-medium">{walletState.networkName}</span>
            </div>
          </div>

          {/* 地址信息 */}
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-sm">Address</span>
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={copyAddress}
                  className="p-1 hover:bg-gray-700 rounded transition-colors"
                >
                  {copySuccess ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={openEtherscan}
                  className="p-1 hover:bg-gray-700 rounded transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </motion.button>
              </div>
            </div>
            <span className="text-white text-sm font-mono">
              {walletState.address ? formatAddress(walletState.address) : ''}
            </span>
          </div>

          {/* 余额信息 */}
          <div className="p-3 bg-gray-800/50 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Balance</span>
              <span className="text-white text-sm font-medium">
                {walletState.balance ? `${formatBalance(walletState.balance)} ETH` : 'Loading...'}
              </span>
            </div>
          </div>

          {/* 断开连接按钮 */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={disconnectWallet}
            className="w-full py-2 px-4 bg-gray-700 text-gray-300 font-medium rounded-lg hover:bg-gray-600 transition-colors"
          >
            Disconnect
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}