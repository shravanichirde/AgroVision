export default function LoadingSpinner({ text = 'Analyzing crop image...' }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 backdrop-blur-sm">
      <div className="glass-card p-10 flex flex-col items-center gap-6 animate-fade-in">
        <div className="relative">
          <div className="loader"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🌿</span>
          </div>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-white">{text}</p>
          <p className="text-sm text-gray-400 mt-1">Our AI is processing your image...</p>
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
