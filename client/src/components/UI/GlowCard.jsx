const GlowCard = ({ children, className = '', glowColor = 'red' }) => {
  const glowColors = {
    red: 'shadow-red-600/50',
    blue: 'shadow-blue-600/50',
    purple: 'shadow-purple-600/50',
    pink: 'shadow-pink-600/50',
    green: 'shadow-green-600/50',
  };

  return (
    <div className={`relative group ${className}`}>
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-${glowColor}-600 to-${glowColor}-400 rounded-2xl blur opacity-0 group-hover:opacity-75 transition duration-500`} />
      <div className="relative bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] rounded-2xl border border-[#2a2a2a] hover:border-[#3a3a3a] transition-all duration-300">
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
