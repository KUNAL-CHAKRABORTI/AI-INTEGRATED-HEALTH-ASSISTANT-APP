import { motion } from 'framer-motion';

const QRScanner = () => {
  const ngrokUrl = 'https://willow-tuskless-crustily.ngrok-free.dev';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-900/80 via-purple-900/30 to-slate-900/80 backdrop-blur-xl rounded-3xl border border-purple-500/40 shadow-2xl p-8"
    >
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/25">
          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 12h3v8h14v-8h3L12 2zm0 2.69l5.66 5.66-1.41 1.41L12 8.41l-3.88 3.88-1.41-1.41L12 4.69zm6 12.31H6v-2h12v2z"/>
          </svg>
        </div>
        <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-3">
          📱 Share with Phone
        </h3>
        <p className="text-white/60 mb-6 text-lg max-w-md mx-auto leading-relaxed">
          Scan QR to instantly visit on mobile - works with any phone camera!
        </p>
        <div className="max-w-md mx-auto mb-6 p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(ngrokUrl)}`} 
            alt="QR Code Scanner" 
            className="w-64 h-64 mx-auto rounded-xl shadow-2xl border-4 border-white/20"
          />
        </div>
        <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-4 mb-6">
          <p className="text-sm text-white/50 mb-1">Live URL:</p>
          <p className="font-mono text-white text-lg break-all">{ngrokUrl}</p>
        </div>
        <motion.button
          className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg shadow-purple-500/25 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigator.clipboard.writeText(ngrokUrl)}
        >
          📋 Copy URL
        </motion.button>
      </div>
    </motion.div>
  );
};

export default QRScanner;

