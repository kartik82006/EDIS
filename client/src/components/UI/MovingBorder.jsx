const MovingBorder = ({ children, className = '', duration = 3000, borderRadius = '1.5rem' }) => {
  return (
    <div 
      className={`relative p-[2px] ${className}`}
      style={{ borderRadius }}
    >
      <div 
        className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 opacity-75 blur-sm"
        style={{
          animation: `spin ${duration}ms linear infinite`,
        }}
      />
      <div 
        className="relative bg-[#0f0f0f] rounded-[1.4rem] p-6"
        style={{ borderRadius: `calc(${borderRadius} - 2px)` }}
      >
        {children}
      </div>
    </div>
  );
};

export default MovingBorder;
