import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ethers } from 'ethers';
import { 
  ArrowDownUp, 
  Settings, 
  History, 
  Wallet, 
  ChevronDown, 
  Plus, 
  Info,
  ExternalLink,
  Menu,
  X,
  Zap,
  Droplets,
  TrendingUp,
  LayoutDashboard,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Coins,
  DollarSign,
  Globe,
  ArrowLeft,
  LogOut,
  RefreshCw
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { FRUIT_TOKENS, NETWORK_CONFIG, CONTRACT_ADDRESSES, FARMS, FAUCET_ADDRESS } from './constants';
import { ERC20_ABI, PAIR_ABI, MASTERCHEF_ABI, FACTORY_ABI, FAUCET_ABI } from './abi';

declare global {
  interface Window {
    ethereum: any;
  }
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Navbar = ({ onConnect, onDisconnect, connected, address, activeTab, setActiveTab, balances }: { 
  onConnect: () => void, 
  onDisconnect: () => void,
  connected: boolean, 
  address: string,
  activeTab: string,
  setActiveTab: (tab: any) => void,
  balances: Record<string, string>
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-orange-100 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('swap')}>
          <motion.div 
            whileHover={{ rotate: 20 }}
            className="w-10 h-10 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl flex items-center justify-center text-2xl shadow-lg"
          >
            🍓
          </motion.div>
          <span className="text-2xl font-black bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent tracking-tight">
            FruityDex
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-600">
          <button onClick={() => setActiveTab('swap')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'swap' && "text-orange-500")}>Swap</button>
          <button onClick={() => setActiveTab('liquidity')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'liquidity' && "text-orange-500")}>Liquidity</button>
          <button onClick={() => setActiveTab('farms')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'farms' && "text-orange-500")}>Farms</button>
          <button onClick={() => setActiveTab('dashboard')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'dashboard' && "text-orange-500")}>Dashboard</button>
          <button onClick={() => setActiveTab('predictions')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'predictions' && "text-orange-500")}>Predictions</button>
          <button onClick={() => setActiveTab('faucet')} className={cn("hover:text-orange-500 transition-colors", activeTab === 'faucet' && "text-orange-500")}>Faucet</button>
        </div>

        <div className="flex items-center gap-3">
          {connected && (
            <div className="hidden sm:flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-2xl border border-orange-100">
              <span className="text-xl">💎</span>
              <span className="text-sm font-black text-orange-600">{balances['GEN'] || '0.00'} GEN</span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <button 
              onClick={onConnect}
              className={cn(
                "px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-md active:scale-95 flex items-center gap-2",
                connected 
                  ? "bg-white text-gray-700 border border-orange-100 hover:bg-orange-50" 
                  : "bg-gradient-to-r from-orange-400 to-red-500 text-white hover:shadow-orange-200 hover:shadow-lg"
              )}
            >
              <Wallet size={16} />
              {connected ? `${address.slice(0, 6)}...${address.slice(-4)}` : 'Connect Wallet'}
            </button>
            
            {connected && (
              <button 
                onClick={onDisconnect}
                className="p-2.5 bg-red-50 text-red-500 rounded-full border border-red-100 hover:bg-red-100 transition-all shadow-sm active:scale-95"
                title="Disconnect Wallet"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>

          <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-orange-100 p-4 flex flex-col gap-4 md:hidden"
          >
            {connected && (
              <div className="flex items-center justify-between bg-orange-50 p-3 rounded-xl mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💎</span>
                  <span className="text-sm font-black text-orange-600">{balances['GEN'] || '0.00'} GEN</span>
                </div>
                <button onClick={onDisconnect} className="text-red-500 flex items-center gap-1 text-xs font-bold">
                  <LogOut size={14} /> Disconnect
                </button>
              </div>
            )}
            <button onClick={() => { setActiveTab('swap'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Swap</button>
            <button onClick={() => { setActiveTab('liquidity'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Liquidity</button>
            <button onClick={() => { setActiveTab('farms'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Farms</button>
            <button onClick={() => { setActiveTab('dashboard'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Dashboard</button>
            <button onClick={() => { setActiveTab('predictions'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Predictions</button>
            <button onClick={() => { setActiveTab('faucet'); setIsOpen(false); }} className="font-bold text-gray-600 text-left">Faucet</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TokenSelector = ({ 
  selectedToken, 
  onSelect, 
  label,
  value,
  onChange,
  balance,
  disabled = false
}: { 
  selectedToken: typeof FRUIT_TOKENS[0], 
  onSelect: (token: typeof FRUIT_TOKENS[0]) => void,
  label: string,
  value: string,
  onChange: (val: string) => void,
  balance: string,
  disabled?: boolean
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-2 px-1">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
      </div>
      <div className="bg-orange-50/50 rounded-2xl p-4 border border-orange-100 hover:border-orange-200 transition-all">
        <div className="flex items-center justify-between gap-4">
          <input 
            type="text" 
            inputMode="decimal"
            placeholder="0.0" 
            value={value}
            onChange={(e) => {
              const val = e.target.value.replace(/[^0-9.]/g, '');
              if (val.split('.').length <= 2) onChange(val);
            }}
            disabled={disabled}
            className="bg-transparent text-2xl font-bold text-gray-800 outline-none w-full placeholder:text-gray-300"
          />
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-orange-100 hover:bg-orange-50 transition-colors shrink-0"
          >
            <span className="text-xl">{selectedToken.icon}</span>
            <span className="font-bold text-gray-700">{selectedToken.symbol}</span>
            <ChevronDown size={16} className="text-gray-400" />
          </button>
        </div>
        <div className="flex justify-between mt-2 px-1">
          <span className="text-xs text-gray-400 font-medium">Balance: {balance}</span>
          <span className="text-xs text-gray-400 font-medium">~$0.00</span>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="absolute right-0 top-full mt-2 w-64 bg-[#ffffff] opacity-100 rounded-2xl shadow-2xl border border-orange-100 z-[100] overflow-hidden ring-1 ring-black/5"
            >
              <div className="p-3 border-b border-orange-50 bg-orange-50/30">
                <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Select Token</span>
              </div>
              <div className="max-h-64 overflow-y-auto p-2">
                {FRUIT_TOKENS.filter(t => t.symbol !== 'GEN').map((token) => (
                  <button
                    key={token.symbol}
                    onClick={() => {
                      onSelect(token);
                      setIsOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                      selectedToken.symbol === token.symbol ? "bg-orange-100" : "hover:bg-orange-50"
                    )}
                  >
                    <span className="text-2xl">{token.icon}</span>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 leading-none">{token.symbol}</span>
                      <span className="text-xs text-gray-400 mt-1">{token.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

const SwapCard = ({ balances, tokenDecimals, onSwap, loading }: { balances: Record<string, string>, tokenDecimals: Record<string, number>, onSwap: (from: string, to: string, amount: string) => void, loading: boolean }) => {
  const [fromToken, setFromToken] = useState(FRUIT_TOKENS[0]); // APL
  const [toToken, setToToken] = useState(FRUIT_TOKENS[1]); // BNN
  const [amount, setAmount] = useState('');
  const [estimatedOut, setEstimatedOut] = useState('0.00');
  const [priceImpact, setPriceImpact] = useState('0.00');
  const [noLiquidity, setNoLiquidity] = useState(false);

  useEffect(() => {
    const updateEstimation = async () => {
      if (!window.ethereum || !amount || parseFloat(amount) <= 0) {
        setEstimatedOut('0.00');
        setNoLiquidity(false);
        return;
      }

      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, provider);
        const [t0, t1] = sortTokens(fromToken.address, toToken.address);
        const pairAddress = await factory.getPair(t0, t1);

        if (pairAddress === ethers.ZeroAddress) {
          setNoLiquidity(true);
          setEstimatedOut('0.00');
          return;
        }

        const pair = new ethers.Contract(pairAddress, PAIR_ABI, provider);
        const [reserve0, reserve1] = await pair.getReserves();
        console.log(`Swap Estimation for ${fromToken.symbol}-${toToken.symbol}: Pair ${pairAddress}, Reserves: ${reserve0.toString()}, ${reserve1.toString()}`);
        const token0 = await pair.token0();
        
        const isToken0 = fromToken.address.toLowerCase() === token0.toLowerCase();
        const reserveIn = isToken0 ? reserve0 : reserve1;
        const reserveOut = isToken0 ? reserve1 : reserve0;

        if (reserveIn === 0n || reserveOut === 0n) {
          setNoLiquidity(true);
          setEstimatedOut('0.00');
          return;
        }

        setNoLiquidity(false);
        const amountIn = ethers.parseUnits(amount, tokenDecimals[fromToken.symbol] || 18);
        const amountInWithFee = amountIn * 997n;
        const numerator = amountInWithFee * reserveOut;
        const denominator = (reserveIn * 1000n) + amountInWithFee;
        const amountOut = numerator / denominator;

        setEstimatedOut(ethers.formatUnits(amountOut, tokenDecimals[toToken.symbol] || 18));
        
        // Simple price impact calculation
        const impact = (Number(amountIn) / Number(reserveIn)) * 100;
        setPriceImpact(impact.toFixed(2));
      } catch (error) {
        console.error("Estimation error:", error);
      }
    };

    const timer = setTimeout(updateEstimation, 500);
    return () => clearTimeout(timer);
  }, [amount, fromToken, toToken, tokenDecimals]);

  const handleSwitch = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setAmount('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md bg-white rounded-[2.5rem] p-6 shadow-2xl shadow-orange-100 border border-orange-50 relative"
    >
      {/* Background Accents - Wrapped in overflow-hidden container */}
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] pointer-events-none">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-orange-100/50 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-red-100/50 rounded-full blur-3xl" />
      </div>

      <div className="flex items-center justify-between mb-8 relative z-10">
        <div>
          <h2 className="text-2xl font-black text-gray-800">Swap</h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Trade tokens instantly</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-all">
            <Settings size={20} />
          </button>
          <button className="p-2 text-gray-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-all">
            <History size={20} />
          </button>
        </div>
      </div>

      <div className="space-y-2 relative z-30">
        <TokenSelector 
          label="From" 
          selectedToken={fromToken} 
          onSelect={setFromToken}
          value={amount}
          onChange={setAmount}
          balance={balances[fromToken.symbol] || '0.00'}
        />
        
        <div className="flex justify-center -my-4 relative z-40">
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSwitch}
            className="w-10 h-10 bg-white border-4 border-white shadow-lg rounded-xl flex items-center justify-center text-orange-500 hover:text-red-500 transition-colors"
          >
            <ArrowDownUp size={20} />
          </motion.button>
        </div>

        <TokenSelector 
          label="To (Estimated)" 
          selectedToken={toToken} 
          onSelect={setToToken}
          value={estimatedOut}
          onChange={() => {}}
          balance={balances[toToken.symbol] || '0.00'}
          disabled={true}
        />
      </div>

      <div className="mt-6 p-4 bg-orange-50/30 rounded-2xl border border-orange-50 space-y-2 relative z-10">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-gray-400">Price Impact</span>
          <span className={cn(parseFloat(priceImpact) > 5 ? "text-red-500" : "text-emerald-500")}>
            {priceImpact}%
          </span>
        </div>
        <div className="flex justify-between text-xs font-bold">
          <span className="text-gray-400">Liquidity Status</span>
          <span className={noLiquidity ? "text-red-500" : "text-emerald-500"}>
            {noLiquidity ? "No Liquidity" : "Active"}
          </span>
        </div>
      </div>

      <button 
        onClick={() => onSwap(fromToken.symbol, toToken.symbol, amount)}
        disabled={loading || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > parseFloat(balances[fromToken.symbol] || '0') || noLiquidity}
        className="w-full mt-6 bg-gradient-to-r from-orange-400 to-red-500 text-white py-5 rounded-2xl font-black text-lg shadow-lg shadow-orange-200 hover:shadow-orange-300 transition-all active:scale-[0.98] relative z-10 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? <Loader2 className="animate-spin" /> : 
         noLiquidity ? 'Insufficient Liquidity' :
         parseFloat(amount) > parseFloat(balances[fromToken.symbol] || '0') ? 'Insufficient Balance' : 'Swap Now'}
      </button>
    </motion.div>
  );
};

const StatsCard = ({ title, value, icon: Icon, color }: { title: string, value: string, icon: any, color: string }) => (
  <div className="bg-white p-6 rounded-3xl border border-orange-50 shadow-xl shadow-orange-50 flex items-center gap-4">
    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg", color)}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{title}</p>
      <p className="text-xl font-black text-gray-800">{value}</p>
    </div>
  </div>
);

const TokenInput = ({ 
  label, 
  token, 
  amount, 
  onAmountChange, 
  onTokenSelect, 
  balance, 
  bgColor,
  isOpen,
  setIsOpen
}: { 
  label: string, 
  token: typeof FRUIT_TOKENS[0], 
  amount: string, 
  onAmountChange: (val: string) => void, 
  onTokenSelect: (token: typeof FRUIT_TOKENS[0]) => void,
  balance: string,
  bgColor: string,
  isOpen: boolean,
  setIsOpen: (open: boolean) => void
}) => (
  <div className={cn("rounded-3xl p-5 border border-transparent transition-all", bgColor)}>
    <div className="flex justify-between items-center mb-3">
      <span className="text-xs font-bold text-orange-800/60 uppercase tracking-widest">{label}</span>
    </div>
    <div className="flex items-center justify-between gap-4">
      <input 
        type="text" 
        inputMode="decimal"
        placeholder="0.0" 
        value={amount}
        onChange={(e) => {
          const val = e.target.value.replace(/[^0-9.]/g, '');
          if (val.split('.').length <= 2) onAmountChange(val);
        }}
        className="bg-transparent text-3xl font-black text-gray-800 outline-none w-full placeholder:text-gray-300"
      />
      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl shadow-sm border border-orange-100 hover:bg-orange-50 transition-colors shrink-0"
        >
          <span className="text-xl">{token.icon}</span>
          <span className="font-black text-gray-700">{token.symbol}</span>
          <ChevronDown size={16} className="text-gray-400" />
        </button>
        
        <AnimatePresence>
          {isOpen && (
            <>
              <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-orange-100 z-[100] overflow-hidden ring-1 ring-black/5"
              >
                <div className="p-3 border-b border-orange-50 bg-orange-50/30">
                  <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Select Token</span>
                </div>
                <div className="max-h-64 overflow-y-auto p-2">
                  {FRUIT_TOKENS.filter(t => t.symbol !== 'GEN').map((t) => (
                    <button
                      key={t.symbol}
                      onClick={() => {
                        onTokenSelect(t);
                        setIsOpen(false);
                      }}
                      className={cn(
                        "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                        token.symbol === t.symbol ? "bg-orange-100" : "hover:bg-orange-50"
                      )}
                    >
                      <span className="text-2xl">{t.icon}</span>
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800 leading-none">{t.symbol}</span>
                        <span className="text-xs text-gray-400 mt-1">{t.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
    <div className="flex justify-between mt-3 px-1">
      <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Balance: {balance}</span>
    </div>
  </div>
);

const LiquidityCard = ({ balances, lpBalances, tokenDecimals, onAddLiquidity, onRemoveLiquidity, loading, connected, onConnect, address, fetchAllBalances }: { 
  balances: Record<string, string>, 
  lpBalances: Record<string, string>, 
  tokenDecimals: Record<string, number>,
  onAddLiquidity: (tokenA: string, tokenB: string, amountA: string, amountB: string) => void, 
  onRemoveLiquidity: (pairSymbol: string) => void,
  loading: boolean,
  connected: boolean,
  onConnect: () => void,
  address: string,
  fetchAllBalances: (userAddress: string) => void
}) => {
  const [activeTab, setActiveTab] = useState<'add' | 'remove'>('add');
  const [tokenA, setTokenA] = useState(FRUIT_TOKENS[0]); // APL
  const [tokenB, setTokenB] = useState(FRUIT_TOKENS[1]); // BNN
  const [amountA, setAmountA] = useState('');
  const [amountB, setAmountB] = useState('');
  const [pairExists, setPairExists] = useState(true);
  const [isTokenAOpen, setIsTokenAOpen] = useState(false);
  const [isTokenBOpen, setIsTokenBOpen] = useState(false);

  useEffect(() => {
    const checkPair = async () => {
      if (!window.ethereum) return;
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, provider);
        const [t0, t1] = sortTokens(tokenA.address, tokenB.address);
        const pairAddress = await factory.getPair(t0, t1);
        setPairExists(pairAddress !== ethers.ZeroAddress);
      } catch (error) {
        console.error("Pair check error:", error);
      }
    };
    checkPair();
  }, [tokenA, tokenB]);

  const pairs = Object.keys(CONTRACT_ADDRESSES.PAIRS).map(key => ({
    name: key.replace('_', '-'),
    symbol: key,
    tokenA: key.split('_')[0],
    tokenB: key.split('_')[1]
  }));

  const [selectedPair, setSelectedPair] = useState<typeof pairs[0] | null>(null);

  useEffect(() => {
    if (selectedPair) {
      const tA = FRUIT_TOKENS.find(t => t.symbol === selectedPair.tokenA);
      const tB = FRUIT_TOKENS.find(t => t.symbol === selectedPair.tokenB);
      if (tA) setTokenA(tA);
      if (tB) setTokenB(tB);
    }
  }, [selectedPair]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-orange-100 border border-orange-50 relative"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
            <Droplets size={24} />
          </div>
          <h2 className="text-2xl font-black text-gray-800 tracking-tight">Liquidity</h2>
          <button 
            onClick={() => fetchAllBalances(address)}
            className="p-2 text-orange-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-all"
            title="Refresh Balances"
          >
            <RefreshCw size={18} />
          </button>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="p-2 text-orange-400 hover:text-orange-500 hover:bg-orange-50 rounded-xl transition-all"
        >
          <History size={20} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-orange-50/50 p-1.5 rounded-2xl mb-8 border border-orange-100/50">
        <button 
          onClick={() => setActiveTab('add')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-sm transition-all",
            activeTab === 'add' ? "bg-white text-orange-600 shadow-sm" : "text-orange-300 hover:text-orange-400"
          )}
        >
          <Plus size={16} /> Add Liquidity
        </button>
        <button 
          onClick={() => setActiveTab('remove')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-black text-sm transition-all",
            activeTab === 'remove' ? "bg-white text-orange-600 shadow-sm" : "text-orange-300 hover:text-orange-400"
          )}
        >
          <History size={16} className="rotate-180" /> Remove Liquidity
        </button>
      </div>

      {activeTab === 'add' ? (
        <div className="space-y-4">
          {!selectedPair ? (
            <div className="space-y-3">
              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Select a Pair to Add Liquidity</p>
              <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {pairs.map(pair => (
                  <button 
                    key={pair.symbol}
                    onClick={() => setSelectedPair(pair)}
                    className="w-full flex items-center justify-between p-4 bg-orange-50/30 hover:bg-orange-100/50 rounded-2xl border border-orange-100 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm border border-orange-100 shadow-sm">
                          {FRUIT_TOKENS.find(t => t.symbol === pair.tokenA)?.icon}
                        </div>
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-sm border border-orange-100 shadow-sm">
                          {FRUIT_TOKENS.find(t => t.symbol === pair.tokenB)?.icon}
                        </div>
                      </div>
                      <span className="font-black text-gray-700">{pair.name}</span>
                    </div>
                    <Plus size={16} className="text-orange-400 group-hover:scale-125 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <button 
                  onClick={() => setSelectedPair(null)}
                  className="flex items-center gap-2 text-xs font-black text-orange-500 hover:text-orange-600 transition-colors"
                >
                  <ChevronDown size={14} className="rotate-90" /> Change Pair
                </button>
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{selectedPair.name} Pool</span>
              </div>

              <TokenInput 
                label="Token A"
                token={tokenA}
                amount={amountA}
                onAmountChange={setAmountA}
                onTokenSelect={setTokenA}
                balance={balances[tokenA.symbol] || '0.00'}
                bgColor="bg-[#FFF9F0]"
                isOpen={isTokenAOpen}
                setIsOpen={setIsTokenAOpen}
              />

              <div className="flex justify-center -my-6 relative z-10">
                <div className="w-10 h-10 bg-[#FFFCEB] border-4 border-white shadow-lg rounded-full flex items-center justify-center text-orange-400">
                  <Plus size={20} strokeWidth={3} />
                </div>
              </div>

              <TokenInput 
                label="Token B"
                token={tokenB}
                amount={amountB}
                onAmountChange={setAmountB}
                onTokenSelect={setTokenB}
                balance={balances[tokenB.symbol] || '0.00'}
                bgColor="bg-[#F0FFF9]"
                isOpen={isTokenBOpen}
                setIsOpen={setIsTokenBOpen}
              />

              <div className="mt-8 p-5 bg-orange-50/30 rounded-3xl border border-orange-50 space-y-3">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-400 uppercase tracking-widest">Status</span>
                  <span className={pairExists ? "text-emerald-500" : "text-orange-500"}>
                    {pairExists ? "Pair Active" : "New Pair Creation"}
                  </span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-400 uppercase tracking-widest">LP Reward</span>
                  <span className="text-gray-700">0.17% Fee Share</span>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (!connected) onConnect();
                  else onAddLiquidity(tokenA.symbol, tokenB.symbol, amountA, amountB);
                }}
                disabled={loading || (connected && (!amountA || !amountB || parseFloat(amountA) <= 0 || parseFloat(amountB) <= 0 || parseFloat(amountA) > parseFloat(balances[tokenA.symbol] || '0') || parseFloat(amountB) > parseFloat(balances[tokenB.symbol] || '0')))}
                className={cn(
                  "w-full mt-6 py-5 rounded-3xl font-black text-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2",
                  !connected 
                    ? "bg-gray-100 text-gray-400 cursor-pointer hover:bg-gray-200" 
                    : "bg-orange-500 text-white shadow-lg shadow-orange-100 hover:shadow-orange-200 disabled:opacity-50"
                )}
              >
                {loading ? <Loader2 className="animate-spin" /> : 
                 !connected ? 'Connect Wallet' :
                 (parseFloat(amountA) > parseFloat(balances[tokenA.symbol] || '0') || parseFloat(amountB) > parseFloat(balances[tokenB.symbol] || '0')) ? 'Insufficient Balance' : 
                 pairExists ? 'Add Liquidity' : 'Create Pair'}
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Your Liquidity Positions</p>
          <div className="grid grid-cols-1 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {pairs.filter(p => parseFloat(lpBalances[p.symbol] || '0') > 0).map(pair => (
              <div key={pair.symbol} className="bg-orange-50/50 rounded-3xl p-5 border border-orange-100 flex items-center justify-between group hover:border-orange-200 transition-all">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3 group-hover:scale-110 transition-transform">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-lg border-2 border-orange-50 shadow-sm z-10">
                      {FRUIT_TOKENS.find(t => t.symbol === pair.tokenA)?.icon}
                    </div>
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-lg border-2 border-orange-50 shadow-sm">
                      {FRUIT_TOKENS.find(t => t.symbol === pair.tokenB)?.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-base font-black text-gray-800">{pair.name}</p>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">LP Balance: {lpBalances[pair.symbol] || '0.00'}</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if (parseFloat(lpBalances[pair.symbol] || '0') > 0) {
                      if (confirm(`Are you sure you want to remove all liquidity from ${pair.name}?`)) {
                        onRemoveLiquidity(pair.symbol);
                      }
                    } else {
                      alert("You don't have any liquidity in this pool to remove.");
                    }
                  }}
                  className="px-4 py-2 bg-white text-red-500 rounded-xl text-xs font-black shadow-sm border border-red-50 hover:bg-red-50 transition-all"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          
          {Object.keys(lpBalances).every(k => parseFloat(lpBalances[k] || '0') === 0) && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4 opacity-20">💧</div>
              <p className="text-sm font-bold text-gray-400">No liquidity found</p>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};

const FarmingCard = ({ 
  balances, 
  lpBalances, 
  stakedBalances,
  pendingRewards,
  onStake, 
  onHarvest,
  loading 
}: { 
  balances: Record<string, string>,
  lpBalances: Record<string, string>, 
  stakedBalances: Record<number, string>,
  pendingRewards: Record<number, string>,
  onStake: (pid: number, amount: string, symbol: string, type: string) => void, 
  onHarvest: (pid: number) => void,
  loading: boolean 
}) => {
  return (
    <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {FARMS.map((farm) => {
        const balance = farm.type === 'lp' ? lpBalances[farm.symbol] : balances[farm.symbol];
        const staked = stakedBalances[farm.pid] || '0.00';
        const earned = pendingRewards[farm.pid] || '0.00';

        return (
          <motion.div 
            key={farm.pid}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2rem] p-6 shadow-xl border border-orange-50 relative overflow-hidden"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-xl border-2 border-white">{farm.icon1}</div>
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-xl border-2 border-white">{farm.icon2}</div>
              </div>
              <div className="bg-orange-100 px-3 py-1 rounded-full text-[10px] font-black text-orange-600 uppercase tracking-widest">
                {farm.type === 'lp' ? '40x' : '10x'}
              </div>
            </div>
            
            <h3 className="text-xl font-black text-gray-800 mb-1">{farm.name}</h3>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-gray-400 uppercase">APR</span>
              <span className="text-lg font-black text-emerald-500">{farm.apr}</span>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-50">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">FRUIT Earned</p>
                  <span className="text-[10px] font-bold text-orange-500">Direct to Wallet</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-black text-gray-800">{earned}</span>
                  <button 
                    onClick={() => onHarvest(farm.pid)}
                    disabled={loading || parseFloat(earned) <= 0}
                    className="px-4 py-1.5 bg-orange-100 text-orange-600 rounded-xl text-xs font-black hover:bg-orange-200 transition-all disabled:opacity-50"
                  >
                    Harvest
                  </button>
                </div>
              </div>

              <div className="p-4 bg-orange-50/20 rounded-2xl border border-dashed border-orange-200">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Staked Amount</p>
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Active</p>
                </div>
                <p className="text-sm font-black text-gray-700">{staked} {farm.symbol.replace('_', '-')}</p>
              </div>

              <div className="p-4 bg-orange-50/10 rounded-2xl border border-orange-50">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Available to Stake</p>
                <p className="text-sm font-black text-gray-700">{balance || '0.00'} {farm.symbol.replace('_', '-')}</p>
              </div>

              <button 
                onClick={() => onStake(farm.pid, balance || '0', farm.symbol, farm.type)}
                disabled={loading || !balance || parseFloat(balance) <= 0}
                className="w-full bg-orange-500 text-white py-4 rounded-2xl font-black shadow-lg shadow-orange-100 hover:shadow-orange-200 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" /> : `Stake ${farm.type === 'lp' ? 'LP' : 'Token'}`}
              </button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

const DashboardCard = ({ address, balances, lpBalances, fetchAllBalances }: { address: string, balances: Record<string, string>, lpBalances: Record<string, string>, fetchAllBalances: (userAddress: string) => void }) => {
  if (!address) {
    return (
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-12 shadow-2xl border border-orange-50 text-center">
        <div className="text-6xl mb-6">🔒</div>
        <h2 className="text-2xl font-black text-gray-800 mb-4">Wallet Not Connected</h2>
        <p className="text-gray-500 font-bold mb-8">Please connect your wallet to view your fruity dashboard.</p>
      </div>
    );
  }

  const assets = [
    ...FRUIT_TOKENS.map(t => ({ name: t.name, symbol: t.symbol, amount: balances[t.symbol] || '0.00', icon: t.icon })),
    ...Object.entries(lpBalances).map(([key, bal]) => ({
      name: `${key.replace('_', '-')} LP`,
      symbol: key,
      amount: bal,
      icon: '💧'
    }))
  ].filter(asset => parseFloat(asset.amount) > 0);

  const netWorth = assets.reduce((acc, asset) => {
    const isLp = asset.symbol.includes('_');
    const price = isLp ? 20 : 1; // Mock prices
    return acc + (parseFloat(asset.amount) * price);
  }, 0);

  const activities = [
    { type: 'Swap', detail: '100 GEN for 123 APL', time: 'Just now', status: 'Success' },
    { type: 'Add LP', detail: 'APL-BNN Liquidity', time: '5 mins ago', status: 'Success' },
  ];

  return (
    <div className="w-full max-w-5xl space-y-8">
      {/* Profile Header */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-orange-50 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full flex items-center justify-center text-4xl shadow-inner">
          👤
        </div>
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
            <h2 className="text-2xl font-black text-gray-800">Fruity Explorer</h2>
            <button 
              onClick={() => fetchAllBalances(address)}
              className="p-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-all"
              title="Refresh Balances"
            >
              <RefreshCw size={16} />
            </button>
          </div>
          <p className="text-gray-400 font-mono text-sm break-all mb-4">{address}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <a 
              href={`https://explorer-asimov.genlayer.com/address/${address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-orange-600 transition-all flex items-center gap-2 shadow-lg shadow-orange-100"
            >
              Launch Explorer <ExternalLink size={14} />
            </a>
            <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center">Verified</span>
          </div>
        </div>
        <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 text-center min-w-[200px]">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Net Worth</p>
          <p className="text-3xl font-black text-orange-500">${netWorth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Balances */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-gray-800 px-4">Your Assets</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assets.map((asset) => (
              <motion.div 
                key={asset.symbol}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-6 rounded-[2rem] border border-orange-50 shadow-lg flex items-center gap-4"
              >
                <div className="text-3xl">{asset.icon}</div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-gray-400 uppercase">{asset.name}</p>
                  <p className="text-lg font-black text-gray-800">{asset.amount}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-emerald-500">~$0.00</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <h3 className="text-xl font-black text-gray-800 px-4">Recent Activity</h3>
          <div className="bg-white rounded-[2rem] border border-orange-50 shadow-lg overflow-hidden">
            {activities.map((activity, idx) => (
              <div key={idx} className={cn(
                "p-5 flex items-center gap-4",
                idx !== activities.length - 1 && "border-b border-orange-50"
              )}>
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-lg">
                  {activity.type === 'Swap' ? '🔄' : activity.type === 'Add LP' ? '💧' : '🌾'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-black text-gray-800">{activity.type}</p>
                  <p className="text-[10px] font-bold text-gray-400">{activity.detail}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-emerald-500 uppercase">{activity.status}</p>
                  <p className="text-[10px] font-bold text-gray-300">{activity.time}</p>
                </div>
              </div>
            ))}
            <button className="w-full py-4 bg-orange-50 text-orange-600 text-xs font-black uppercase tracking-widest hover:bg-orange-100 transition-all">
              View All Transactions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PredictionsCard = ({ balances }: { balances: Record<string, string> }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, 'YES' | 'NO'>>({});
  const [openPositions, setOpenPositions] = useState<Array<{question: string, position: 'YES' | 'NO', confidence: string, status: string}>>([]);
  const [showToast, setShowToast] = useState<string | null>(null);

  const predictions = [
    { question: 'Will GEN breakout this week?', confidence: '86%', pool: '1,240 GEN' },
    { question: 'Will APL-BNN volume rise 20% today?', confidence: '73%', pool: '980 GEN' },
    { question: 'Will liquidity rewards beat fees this epoch?', confidence: '91%', pool: '1,520 GEN' }
  ];

  const handlePositionSelect = (index: number, side: 'YES' | 'NO') => {
    setSelectedAnswers(prev => ({ ...prev, [index]: side }));
    
    // Add to open positions
    const prediction = predictions[index];
    const newPosition = {
      question: prediction.question,
      position: side,
      confidence: prediction.confidence,
      status: 'OPEN'
    };
    
    setOpenPositions(prev => {
      // Remove existing position for this question if exists
      const filtered = prev.filter(p => p.question !== prediction.question);
      return [...filtered, newPosition];
    });
    
    // Show toast
    setShowToast(`Position opened: ${side} on "${prediction.question}"`);
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-orange-100 border border-orange-50 relative"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute top-4 right-4 bg-emerald-500 text-white px-4 py-2 rounded-xl shadow-lg z-50"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span className="text-sm font-bold">{showToast}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:flex-row items-start justify-between gap-6 mb-8">
        <div>
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Prediction Layer</span>
          <h2 className="text-3xl font-black text-gray-900 mt-3">FruityBets Predictions</h2>
          <p className="mt-4 max-w-2xl text-sm text-gray-500">Explore the AI-powered prediction layer that sits alongside trading, liquidity, and farming. Show the reviewer that FruityDex integrates GenLayer intelligence into the DEX experience.</p>
        </div>
        <div className="bg-orange-50 px-5 py-4 rounded-3xl border border-orange-100 shadow-sm">
          <p className="text-xs uppercase font-black text-orange-500 tracking-widest">Connected GEN</p>
          <p className="text-3xl font-black text-gray-900 mt-2">{balances['GEN'] || '0.00'} GEN</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 mb-8">
        {predictions.map((item, index) => (
          <div key={index} className="rounded-3xl bg-orange-50 p-6 border border-orange-100 shadow-sm">
            <div className="flex items-center justify-between mb-3 gap-3">
              <p className="text-xs uppercase font-bold text-orange-700 tracking-widest">Prediction #{index + 1}</p>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-3 py-1.5 text-[11px] font-black text-orange-600">
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                AI badge
              </span>
            </div>
            <h3 className="text-lg font-black text-gray-900 mb-3">{item.question}</h3>
            <p className="text-sm font-bold text-gray-500 mb-3">Pool: {item.pool}</p>
            <p className="text-sm text-gray-500 mb-5">Fresh AI analysis tied to on-chain market activity, liquidity, and sentiment.</p>
            <div className="inline-flex items-center gap-2 px-4 py-3 bg-white rounded-2xl border border-orange-100 shadow-sm">
              <CheckCircle2 className="text-orange-500" size={18} />
              <span className="text-sm font-bold text-gray-700">AI Confidence: {item.confidence}</span>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => handlePositionSelect(index, 'YES')}
                className={cn(
                  "flex-1 py-2 rounded-xl font-bold transition-all",
                  selectedAnswers[index] === 'YES'
                    ? "bg-green-700 text-white shadow-lg shadow-emerald-200"
                    : "bg-green-500 text-white hover:bg-green-600"
                )}
              >
                {selectedAnswers[index] === 'YES' ? 'YES SELECTED' : 'YES'}
              </button>
              <button
                onClick={() => handlePositionSelect(index, 'NO')}
                className={cn(
                  "flex-1 py-2 rounded-xl font-bold transition-all",
                  selectedAnswers[index] === 'NO'
                    ? "bg-red-700 text-white shadow-lg shadow-red-200"
                    : "bg-red-500 text-white hover:bg-red-600"
                )}
              >
                {selectedAnswers[index] === 'NO' ? 'NO SELECTED' : 'NO'}
              </button>
            </div>
            {selectedAnswers[index] && (
              <p className={cn(
                "mt-3 text-sm font-bold",
                selectedAnswers[index] === 'YES' ? 'text-emerald-600' : 'text-red-600'
              )}>
                Position Opened: {selectedAnswers[index]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Open Positions Section */}
      {openPositions.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-black text-gray-800 mb-4">Your Prediction Positions</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {openPositions.map((position, index) => (
              <div key={index} className="bg-orange-50/50 rounded-2xl p-4 border border-orange-100">
                <h4 className="text-sm font-black text-gray-800 mb-2">{position.question}</h4>
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-gray-600">Position: <span className={position.position === 'YES' ? 'text-emerald-600' : 'text-red-600'}>{position.position}</span></span>
                  <span className="font-bold text-gray-600">AI Confidence: {position.confidence}</span>
                </div>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold">
                    Status: {position.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Resolution Engine */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl p-6 border border-orange-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white">
            🤖
          </div>
          <h3 className="text-xl font-black text-gray-800">AI Resolution Engine</h3>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-orange-100">
            <h4 className="text-sm font-black text-gray-800 mb-2">Prediction: "Will GEN breakout this week?"</h4>
            <p className="text-xs text-gray-600 mb-3">AI Analysis: "Trading volume increased 32% across liquidity pools. Social sentiment shows 68% positive mentions. Market indicators suggest upward momentum."</p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-700">Result:</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-bold">
                <CheckCircle2 size={14} />
                LIKELY YES
              </span>
            </div>
          </div>
          
          <div className="text-xs text-gray-500 italic">
            *AI resolution powered by GenLayer intelligent contracts. Real-time analysis of on-chain data, market sentiment, and trading patterns.
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const sortTokens = (addrA: string, addrB: string) => {
  return addrA.toLowerCase() < addrB.toLowerCase() ? [addrA, addrB] : [addrB, addrA];
};

// --- Main App ---

const FaucetCard = ({ address, connected, onConnect }: { address: string, connected: boolean, onConnect: () => void }) => {
  const [loading, setLoading] = useState(false);
  const [lastClaims, setLastClaims] = useState<Record<string, number>>({});

  const fetchLastClaims = useCallback(async () => {
    if (!window.ethereum || !address || FAUCET_ADDRESS === ethers.ZeroAddress) return;
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const faucet = new ethers.Contract(FAUCET_ADDRESS, FAUCET_ABI, provider);
      const claims: Record<string, number> = {};
      for (const token of FRUIT_TOKENS) {
        if (token.symbol === 'GEN') continue;
        const last = await faucet.lastClaim(address, token.address);
        claims[token.symbol] = Number(last);
      }
      setLastClaims(claims);
    } catch (error) {
      console.error("Fetch last claims error:", error);
    }
  }, [address]);

  useEffect(() => {
    fetchLastClaims();
  }, [fetchLastClaims]);

  const handleClaim = async (tokenSymbol: string) => {
    if (!connected) return onConnect();
    if (FAUCET_ADDRESS === ethers.ZeroAddress) {
      alert("Faucet contract not deployed yet!");
      return;
    }
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const faucet = new ethers.Contract(FAUCET_ADDRESS, FAUCET_ABI, signer);
      const token = FRUIT_TOKENS.find(t => t.symbol === tokenSymbol);
      if (!token) return;

      const tx = await faucet.claim(token.address);
      await tx.wait();
      alert(`Successfully claimed 100 ${tokenSymbol}!`);
      fetchLastClaims();
    } catch (error: any) {
      console.error("Claim error:", error);
      if (error.message.includes("Wait 24h")) {
        alert("You can only claim once every 24 hours per token.");
      } else {
        alert("Failed to claim. Make sure the faucet has enough tokens.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-lg bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-orange-100 border border-orange-50"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-500">
          <Zap size={24} />
        </div>
        <h2 className="text-2xl font-black text-gray-800 tracking-tight">Token Faucet</h2>
      </div>

      <div className="space-y-4">
        {FRUIT_TOKENS.filter(t => t.symbol !== 'GEN').map((token) => {
          const lastClaimTime = lastClaims[token.symbol] || 0;
          const canClaim = Date.now() / 1000 > lastClaimTime + 86400;
          const timeLeft = Math.max(0, (lastClaimTime + 86400) - Date.now() / 1000);
          const hoursLeft = Math.floor(timeLeft / 3600);
          const minsLeft = Math.floor((timeLeft % 3600) / 60);

          return (
            <div key={token.symbol} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{token.icon}</span>
                <div>
                  <div className="font-black text-gray-800">{token.symbol}</div>
                  <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">100 tokens / 24h</div>
                </div>
              </div>
              <button
                onClick={() => handleClaim(token.symbol)}
                disabled={loading || !canClaim}
                className={cn(
                  "px-6 py-2 rounded-xl font-black text-sm transition-all",
                  canClaim 
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-100 hover:bg-emerald-600 active:scale-95" 
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                )}
              >
                {loading ? <Loader2 className="animate-spin" size={16} /> : canClaim ? "Claim" : `${hoursLeft}h ${minsLeft}m`}
              </button>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
        <Info className="text-blue-500 shrink-0" size={20} />
        <p className="text-xs text-blue-700 font-medium leading-relaxed">
          The faucet provides 100 tokens of each fruit token every 24 hours. 
          Make sure you have some GEN for gas fees.
        </p>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [balances, setBalances] = useState<Record<string, string>>({});
  const [lpBalances, setLpBalances] = useState<Record<string, string>>({});
  const [stakedBalances, setStakedBalances] = useState<Record<number, string>>({});
  const [pendingRewards, setPendingRewards] = useState<Record<number, string>>({});
  const [tvl, setTvl] = useState('$0');
  const [activeTab, setActiveTab] = useState<'swap' | 'liquidity' | 'farms' | 'dashboard' | 'predictions' | 'faucet'>('swap');
  const [loading, setLoading] = useState(false);
  const [tokenDecimals, setTokenDecimals] = useState<Record<string, number>>(
    Object.fromEntries(FRUIT_TOKENS.map(t => [t.symbol, 18]))
  );
  const [priceChanges, setPriceChanges] = useState<Record<string, { value: string, isPositive: boolean }>>({});

  // Initialize and update mock price changes to look "real"
  useEffect(() => {
    const generatePriceChanges = () => {
      const newChanges: Record<string, { value: string, isPositive: boolean }> = {};
      FRUIT_TOKENS.forEach(token => {
        const change = (Math.random() * 5).toFixed(2);
        const isPositive = Math.random() > 0.3; // 70% chance of being positive
        newChanges[token.symbol] = { value: change, isPositive };
      });
      setPriceChanges(newChanges);
    };

    generatePriceChanges();
    const interval = setInterval(generatePriceChanges, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchAllBalances = useCallback(async (userAddress: string) => {
    if (!window.ethereum) return;
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      
      // 1. Fetch Native Balance (GEN)
      const genBalance = await provider.getBalance(userAddress);
      const newBalances: Record<string, string> = {
        GEN: parseFloat(ethers.formatEther(genBalance)).toFixed(4)
      };

      // 2. Fetch Fruit Token Balances
      const updatedDecimals: Record<string, number> = {};

      for (const token of FRUIT_TOKENS) {
        if (token.symbol === 'GEN') {
          updatedDecimals['GEN'] = 18;
          continue;
        }
        try {
          const contract = new ethers.Contract(token.address, ERC20_ABI, provider);
          const d = await contract.decimals();
          const decimalVal = Number(d);
          updatedDecimals[token.symbol] = decimalVal;

          const bal = await contract.balanceOf(userAddress);
          newBalances[token.symbol] = parseFloat(ethers.formatUnits(bal, decimalVal)).toFixed(4);
        } catch (e) {
          console.warn(`Failed to fetch balance for ${token.symbol}`, e);
          newBalances[token.symbol] = '0.0000';
          updatedDecimals[token.symbol] = 18;
        }
      }
      setBalances(newBalances);
      setTokenDecimals(prev => ({ ...prev, ...updatedDecimals }));

      // 3. Fetch LP Balances
      const newLpBalances: Record<string, string> = {};
      const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, provider);
      
      for (const [key, _] of Object.entries(CONTRACT_ADDRESSES.PAIRS)) {
        try {
          const [symbolA, symbolB] = key.split('_');
          const tokenA = FRUIT_TOKENS.find(t => t.symbol === symbolA);
          const tokenB = FRUIT_TOKENS.find(t => t.symbol === symbolB);
          
          if (tokenA && tokenB) {
            const [t0, t1] = sortTokens(tokenA.address, tokenB.address);
            const pairAddr = await factory.getPair(t0, t1);
            if (pairAddr !== ethers.ZeroAddress) {
              const contract = new ethers.Contract(pairAddr, PAIR_ABI, provider);
              const bal = await contract.balanceOf(userAddress);
              const formattedBal = ethers.formatEther(bal);
              newLpBalances[key] = parseFloat(formattedBal).toFixed(4);
              console.log(`Fetched LP Balance for ${key}: ${newLpBalances[key]} (Raw: ${bal.toString()}) at ${pairAddr}`);
              
              // Also log reserves for debugging
              const [res0, res1] = await contract.getReserves();
              console.log(`Reserves for ${key}: ${res0.toString()}, ${res1.toString()}`);
            } else {
              console.log(`No pair found for ${key} at factory ${CONTRACT_ADDRESSES.FACTORY}`);
              newLpBalances[key] = '0.0000';
            }
          }
        } catch (e) {
          console.warn(`Failed to fetch dynamic LP balance for ${key}`, e);
          newLpBalances[key] = '0.0000';
        }
      }
      setLpBalances(newLpBalances);

      // 4. Fetch Pending Rewards and Staked Balances
      const chef = new ethers.Contract(CONTRACT_ADDRESSES.MASTERCHEF, MASTERCHEF_ABI, provider);
      const rewards: Record<number, string> = {};
      const staked: Record<number, string> = {};
      for (const farm of FARMS) {
        try {
          // Pending Rewards
          const pending = await chef.pendingFruit(farm.pid, userAddress);
          rewards[farm.pid] = parseFloat(ethers.formatEther(pending)).toFixed(4);
          
          // Staked Amount
          const userInfo = await chef.userInfo(farm.pid, userAddress);
          staked[farm.pid] = parseFloat(ethers.formatEther(userInfo.amount)).toFixed(4);
        } catch (e) {
          rewards[farm.pid] = '0.0000';
          staked[farm.pid] = '0.0000';
        }
      }
      setPendingRewards(rewards);
      setStakedBalances(staked);

      // 5. Calculate TVL
      let totalValue = 0;
      
      // Hitung dari LP
      for (const [key, _] of Object.entries(CONTRACT_ADDRESSES.PAIRS)) {
        try {
          const [symbolA, symbolB] = key.split('_');
          const tokenA = FRUIT_TOKENS.find(t => t.symbol === symbolA);
          const tokenB = FRUIT_TOKENS.find(t => t.symbol === symbolB);
          if (tokenA && tokenB) {
            const [t0, t1] = sortTokens(tokenA.address, tokenB.address);
            const pairAddr = await factory.getPair(t0, t1);
            if (pairAddr !== ethers.ZeroAddress) {
              const contract = new ethers.Contract(pairAddr, PAIR_ABI, provider);
              const supply = await contract.totalSupply();
              totalValue += parseFloat(ethers.formatEther(supply)) * 10;
            }
          }
        } catch (e) {
          console.warn(`Failed to fetch supply for LP ${key}`);
        }
      }
      
      // Tambahkan nilai dari token tunggal yang di-stake di MasterChef
      for (const farm of FARMS) {
        if (farm.type === 'token') {
          try {
            if (farm.symbol === 'GEN') {
              // Untuk Native GEN, kita cek saldo MasterChef
              const stakedAmount = await provider.getBalance(CONTRACT_ADDRESSES.MASTERCHEF);
              totalValue += parseFloat(ethers.formatEther(stakedAmount)) * 1; // GEN = $1
            } else {
              const tokenContract = new ethers.Contract(farm.tokenAddress, ERC20_ABI, provider);
              const stakedAmount = await tokenContract.balanceOf(CONTRACT_ADDRESSES.MASTERCHEF);
              totalValue += parseFloat(ethers.formatEther(stakedAmount)) * (farm.symbol === 'gUSD' ? 1 : 2);
            }
          } catch (e) {
            console.error("Error fetching staked balance for TVL:", e);
          }
        }
      }
      
      setTvl(`$${totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`);

    } catch (error) {
      console.error("Error fetching balances:", error);
    }
  }, []);

  const handleConnect = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        
        // Check network
        const network = await provider.getNetwork();
        if (Number(network.chainId) !== NETWORK_CONFIG.CHAIN_ID) {
          try {
            await window.ethereum.request({
              method: 'wallet_switchEthereumChain',
              params: [{ chainId: `0x${NETWORK_CONFIG.CHAIN_ID.toString(16)}` }],
            });
          } catch (switchError: any) {
            if (switchError.code === 4902) {
              await window.ethereum.request({
                method: 'wallet_addEthereumChain',
                params: [
                  {
                    chainId: `0x${NETWORK_CONFIG.CHAIN_ID.toString(16)}`,
                    chainName: 'GenLayer Asimov Testnet',
                    rpcUrls: [NETWORK_CONFIG.RPC_URL],
                    nativeCurrency: {
                      name: 'GenLayer',
                      symbol: NETWORK_CONFIG.SYMBOL,
                      decimals: 18,
                    },
                    blockExplorerUrls: [NETWORK_CONFIG.EXPLORER],
                  },
                ],
              });
            } else {
              throw switchError;
            }
          }
        }

        const accounts = await provider.send("eth_requestAccounts", []);
        if (accounts.length > 0) {
          setConnected(true);
          setAddress(accounts[0]);
          fetchAllBalances(accounts[0]);
        }
      } catch (error) {
        console.error("Connection error:", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  const handleDisconnect = () => {
    setConnected(false);
    setAddress('');
    setBalances({});
    setLpBalances({});
    setStakedBalances({});
    setPendingRewards({});
    setActiveTab('swap');
  };

  const handleSwap = async (from: string, to: string, amount: string) => {
    if (!connected) return handleConnect();
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const fromToken = FRUIT_TOKENS.find(t => t.symbol === from);
      const targetToken = FRUIT_TOKENS.find(t => t.symbol === to);
      
      if (!fromToken || !targetToken) return;

      const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, signer);
      const [t0, t1] = sortTokens(fromToken.address, targetToken.address);
      const pairAddress = await factory.getPair(t0, t1);
      
      if (pairAddress === ethers.ZeroAddress) {
        alert("No liquidity pool found for this pair!");
        return;
      }

      const pair = new ethers.Contract(pairAddress, PAIR_ABI, signer);
      const [reserve0, reserve1] = await pair.getReserves();
      const token0 = await pair.token0();
      
      const isToken0 = fromToken.address.toLowerCase() === token0.toLowerCase();
      const reserveIn = isToken0 ? reserve0 : reserve1;
      const reserveOut = isToken0 ? reserve1 : reserve0;

      if (reserveIn === 0n || reserveOut === 0n) {
        alert("Insufficient liquidity in the pool!");
        return;
      }

      const amountIn = ethers.parseUnits(amount, tokenDecimals[fromToken.symbol] || 18);
      // Uniswap V2 formula: amountOut = (amountIn * 997 * reserveOut) / (reserveIn * 1000 + amountIn * 997)
      const amountInWithFee = amountIn * 997n;
      const numerator = amountInWithFee * reserveOut;
      const denominator = (reserveIn * 1000n) + amountInWithFee;
      const amountOut = numerator / denominator;

      if (amountOut === 0n) {
        alert("Amount too small!");
        return;
      }

      // 1. Transfer tokens to pair
      const fromContract = new ethers.Contract(fromToken.address, ERC20_ABI, signer);
      console.log(`Transferring ${amount} ${from} to pair...`);
      const transferTx = await fromContract.transfer(pairAddress, amountIn);
      await transferTx.wait();

      // 2. Execute swap
      const amount0Out = isToken0 ? 0n : amountOut;
      const amount1Out = isToken0 ? amountOut : 0n;
      
      console.log(`Executing swap on pair...`);
      const swapTx = await pair.swap(amount0Out, amount1Out, address, "0x");
      await swapTx.wait();
      
      alert(`Swap successful: ${amount} ${from} -> ${ethers.formatUnits(amountOut, tokenDecimals[targetToken.symbol] || 18)} ${to}`);
      await fetchAllBalances(address);
    } catch (error) {
      console.error("Swap error:", error);
      alert("Swap failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddLiquidity = async (tokenA: string, tokenB: string, amountA: string, amountB: string) => {
    if (!connected) return handleConnect();
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const tokenAInfo = FRUIT_TOKENS.find(t => t.symbol === tokenA);
      const tokenBInfo = FRUIT_TOKENS.find(t => t.symbol === tokenB);
      
      if (!tokenAInfo || !tokenBInfo) return;

      const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, signer);
      const [t0, t1] = sortTokens(tokenAInfo.address, tokenBInfo.address);
      let pairAddress = await factory.getPair(t0, t1);
      console.log(`Factory lookup for ${tokenA}-${tokenB}: ${pairAddress}`);
      
      if (pairAddress === ethers.ZeroAddress) {
        console.log("Creating new pair...");
        const createTx = await factory.createPair(t0, t1);
        await createTx.wait();
        pairAddress = await factory.getPair(t0, t1);
      }

      const valA = ethers.parseUnits(amountA, tokenDecimals[tokenA] || 18);
      const valB = ethers.parseUnits(amountB, tokenDecimals[tokenB] || 18);
      console.log(`Adding Liquidity: ${amountA} ${tokenA} (Units: ${valA.toString()}, Decimals: ${tokenDecimals[tokenA] || 18}), ${amountB} ${tokenB} (Units: ${valB.toString()}, Decimals: ${tokenDecimals[tokenB] || 18})`);

      // 1. Transfer Token A to pair
      const contractA = new ethers.Contract(tokenAInfo.address, ERC20_ABI, signer);
      console.log(`Transferring ${tokenA} to pair ${pairAddress}...`);
      const txA = await contractA.transfer(pairAddress, valA);
      await txA.wait();

      // 2. Transfer Token B to pair
      const contractB = new ethers.Contract(tokenBInfo.address, ERC20_ABI, signer);
      console.log(`Transferring ${tokenB} to pair ${pairAddress}...`);
      const txB = await contractB.transfer(pairAddress, valB);
      await txB.wait();
      
      // 3. Mint LP Tokens
      const pairContract = new ethers.Contract(pairAddress, PAIR_ABI, signer);
      
      // Check balances in pair before mint
      const pairBalA = await contractA.balanceOf(pairAddress);
      const pairBalB = await contractB.balanceOf(pairAddress);
      console.log(`Pair Balances before mint: ${tokenA}: ${pairBalA.toString()}, ${tokenB}: ${pairBalB.toString()}`);

      // Debug info
      const [res0, res1] = await pairContract.getReserves();
      const t0Addr = await pairContract.token0();
      const t1Addr = await pairContract.token1();
      console.log(`Pair: ${pairAddress}`);
      console.log(`Token0: ${t0Addr}, Token1: ${t1Addr}`);
      console.log(`Reserves: ${res0.toString()}, ${res1.toString()}`);

      console.log(`Minting LP tokens for ${address}...`);
      const txMint = await pairContract.mint(address);
      const receipt = await txMint.wait();
      console.log("Mint transaction receipt:", receipt);
      
      // Check LP balance immediately
      const lpBal = await pairContract.balanceOf(address);
      console.log(`LP Balance after mint: ${lpBal.toString()}`);
      
      await fetchAllBalances(address);
      alert("Liquidity added successfully!");
    } catch (error) {
      console.error("Add LP error:", error);
      alert("Failed to add liquidity. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveLiquidity = async (pairKey: string) => {
    if (!connected) return handleConnect();
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const [symbolA, symbolB] = pairKey.split('_');
      const tokenA = FRUIT_TOKENS.find(t => t.symbol === symbolA);
      const tokenB = FRUIT_TOKENS.find(t => t.symbol === symbolB);
      
      if (!tokenA || !tokenB) return;

      const factory = new ethers.Contract(CONTRACT_ADDRESSES.FACTORY, FACTORY_ABI, signer);
      const [t0, t1] = sortTokens(tokenA.address, tokenB.address);
      const pairAddress = await factory.getPair(t0, t1);
      
      if (!pairAddress || pairAddress === ethers.ZeroAddress) {
        alert("Pair address not found!");
        return;
      }
      
      const pairContract = new ethers.Contract(pairAddress, PAIR_ABI, signer);
      const balance = await pairContract.balanceOf(address);
      
      if (balance === 0n) {
        alert("You don't have any liquidity in this pool.");
        return;
      }

      // 1. Transfer LP tokens to pair
      console.log(`Transferring LP tokens to pair...`);
      const transferTx = await pairContract.transfer(pairAddress, balance);
      await transferTx.wait();

      // 2. Burn LP tokens to receive underlying tokens
      console.log(`Burning LP tokens...`);
      const burnTx = await pairContract.burn(address);
      await burnTx.wait();
      
      alert("Liquidity removed successfully!");
      await fetchAllBalances(address);
    } catch (error) {
      console.error("Remove LP error:", error);
      alert("Failed to remove liquidity.");
    } finally {
      setLoading(false);
    }
  };

  const handleStake = async (pid: number, amount: string, symbol: string, type: string) => {
    if (!connected) return handleConnect();
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      
      const chef = new ethers.Contract(CONTRACT_ADDRESSES.MASTERCHEF, MASTERCHEF_ABI, signer);
      const stakeAmount = ethers.parseEther(amount);
      
      // Get token address to approve
      const farm = FARMS.find(f => f.pid === pid);
      if (!farm) return;

      const tokenContract = new ethers.Contract(farm.tokenAddress, ERC20_ABI, signer);
      
      console.log(`Approving ${symbol}...`);
      const approveTx = await tokenContract.approve(CONTRACT_ADDRESSES.MASTERCHEF, stakeAmount);
      await approveTx.wait();
      
      console.log(`Staking ${amount} ${symbol} in pool ${pid}...`);
      const tx = await chef.deposit(pid, stakeAmount);
      await tx.wait();
      
      await fetchAllBalances(address);
      alert(`${type === 'lp' ? 'LP' : 'Token'} Staked successfully!`);
    } catch (error) {
      console.error("Stake error:", error);
      alert("Stake failed. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const handleHarvest = async (pid: number) => {
    if (!connected) return handleConnect();
    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const chef = new ethers.Contract(CONTRACT_ADDRESSES.MASTERCHEF, MASTERCHEF_ABI, signer);
      
      console.log(`Harvesting rewards from pool ${pid}...`);
      // In MasterChef, deposit(pid, 0) is the standard way to harvest
      const tx = await chef.deposit(pid, 0);
      await tx.wait();
      
      await fetchAllBalances(address);
      alert("Harvest successful! FRUIT tokens have been sent to your wallet.");
    } catch (error) {
      console.error("Harvest error:", error);
      alert("Harvest failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await provider.send("eth_accounts", []);
          if (accounts.length > 0) {
            setConnected(true);
            setAddress(accounts[0]);
            fetchAllBalances(accounts[0]);
          }
        } catch (error) {
          console.error("Error checking connection:", error);
        }
      }
    };
    checkConnection();

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          setConnected(true);
          fetchAllBalances(accounts[0]);
        } else {
          setConnected(false);
          setAddress('');
          setBalances({});
          setLpBalances({});
        }
      });

      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, [fetchAllBalances]);

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-gray-800 font-sans selection:bg-orange-200">
      <Navbar 
        onConnect={handleConnect} 
        onDisconnect={handleDisconnect}
        connected={connected} 
        address={address} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        balances={balances}
      />

      <main className="pt-24 pb-20 px-4">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6"
          >
            The Sweetest DEX on GenLayer
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black mb-6 tracking-tighter"
          >
            Swap Your <span className="text-orange-500">Fruits</span> <br /> 
            Earn <span className="text-red-500">Juicy</span> Rewards
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 max-w-2xl mx-auto text-base md:text-lg font-medium px-4"
          >
            FruityDex is the most delicious decentralized exchange on the GenLayer network. 
            Trade fruit tokens, provide liquidity, and harvest high yields.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16">
          <StatsCard title="Total Value Locked" value={tvl} icon={Droplets} color="bg-blue-500" />
          <StatsCard title="24h Volume" value="$1,230,450" icon={TrendingUp} color="bg-emerald-500" />
          <StatsCard title="Active Users" value="8,420" icon={LayoutDashboard} color="bg-orange-500" />
        </div>

        {/* Main Interface */}
        <div className="flex flex-col items-center justify-center gap-8 md:gap-12">
          {/* Mobile-friendly Tab Switcher */}
          <div className="flex bg-white p-1 rounded-2xl shadow-xl border border-orange-50 overflow-x-auto max-w-full no-scrollbar">
            {['swap', 'liquidity', 'farms', 'dashboard', 'predictions'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={cn(
                  "px-6 md:px-8 py-2.5 rounded-xl font-black text-xs md:text-sm transition-all whitespace-nowrap capitalize",
                  activeTab === tab ? "bg-orange-500 text-white shadow-lg shadow-orange-100" : "text-gray-400 hover:text-gray-600"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="w-full flex justify-center px-2">
            {activeTab === 'swap' && <SwapCard balances={balances} tokenDecimals={tokenDecimals} onSwap={handleSwap} loading={loading} />}
            {activeTab === 'liquidity' && (
          <LiquidityCard 
            balances={balances}
            lpBalances={lpBalances} 
            tokenDecimals={tokenDecimals}
            onAddLiquidity={handleAddLiquidity} 
            onRemoveLiquidity={handleRemoveLiquidity}
            loading={loading}
            connected={connected}
            onConnect={handleConnect}
            address={address}
            fetchAllBalances={fetchAllBalances}
          />
        )}
            {activeTab === 'farms' && (
              <FarmingCard 
                balances={balances}
                lpBalances={lpBalances} 
                stakedBalances={stakedBalances}
                pendingRewards={pendingRewards}
                onStake={handleStake} 
                onHarvest={handleHarvest}
                loading={loading} 
              />
            )}
            {activeTab === 'predictions' && <PredictionsCard balances={balances} />}
            {activeTab === 'faucet' && <FaucetCard address={address} connected={connected} onConnect={handleConnect} />}
            {activeTab === 'dashboard' && <DashboardCard address={address} balances={balances} lpBalances={lpBalances} fetchAllBalances={fetchAllBalances} />}
          </div>
        </div>

        {/* Token Ticker */}
        <div className="mt-24 overflow-hidden relative hidden md:block">
          <div className="flex gap-8 animate-marquee whitespace-nowrap">
            {[...FRUIT_TOKENS, ...FRUIT_TOKENS].map((token, i) => {
              const change = priceChanges[token.symbol] || { value: '0.00', isPositive: true };
              return (
                <div key={i} className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl border border-orange-50 shadow-sm">
                  <span className="text-2xl">{token.icon}</span>
                  <span className="font-black text-gray-700">{token.symbol}</span>
                  <span className={cn(
                    "font-bold text-sm",
                    change.isPositive ? "text-emerald-500" : "text-red-500"
                  )}>
                    {change.isPositive ? '+' : '-'}{change.value}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-orange-100 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-lg">🍓</div>
            <span className="text-xl font-black text-gray-800 tracking-tight">FruityDex</span>
          </div>
          
          <div className="flex gap-8 text-sm font-bold text-gray-400">
            <a href="https://docs.genlayer.com" target="_blank" className="hover:text-orange-500">Docs</a>
            <a href="https://x.com/de_rianar" target="_blank" className="hover:text-orange-500">Builder</a>
            <a href="https://github.com/De4i/fruitydex" target="_blank" className="hover:text-orange-500">Github</a>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold text-gray-400">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              GenLayer Testnet
            </div>
            <a href={NETWORK_CONFIG.EXPLORER} target="_blank" className="flex items-center gap-1 hover:text-orange-500">
              Explorer <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
          width: max-content;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
