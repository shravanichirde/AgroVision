import SeverityBadge from './SeverityBadge';

export default function HistoryCard({ prediction, onClick }) {
  const date = new Date(prediction.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const confidence = Math.round(prediction.confidence * 100);

  return (
    <div
      onClick={() => onClick?.(prediction._id)}
      className="glass-card p-4 cursor-pointer group"
    >
      <div className="flex items-start gap-4">
        {/* Thumbnail */}
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-white/5 flex-shrink-0">
          <img
            src={`http://localhost:5000${prediction.imagePath}`}
            alt="Crop"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => { e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" fill="%2322c55e" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 7L2 14l10 5 10-5-10-5z"/></svg>'; }}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-white truncate">{prediction.diseaseName}</h3>
            <SeverityBadge severity={prediction.severity} />
          </div>
          <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
            <span className="capitalize">🌱 {prediction.cropStage}</span>
            <span>📊 {confidence}%</span>
            <span>📅 {date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
