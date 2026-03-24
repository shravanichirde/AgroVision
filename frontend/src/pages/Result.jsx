import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { historyAPI, reportAPI } from '../services/api';
import ConfidenceChart from '../components/ConfidenceChart';
import SeverityBadge from '../components/SeverityBadge';

export default function Result() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const res = await historyAPI.getOne(id);
      setPrediction(res.data);
    } catch (err) {
      setError('Failed to load prediction result.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const res = await reportAPI.download(id);
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `agrovision-report-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to download report. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this prediction?')) return;
    try {
      await historyAPI.delete(id);
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to delete prediction.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loader"></div>
      </div>
    );
  }

  if (error || !prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="glass-card p-8 text-center max-w-md">
          <p className="text-red-400 mb-4">{error || 'Prediction not found.'}</p>
          <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const severityColors = {
    Low: 'from-green-500/20 to-emerald-500/20',
    Medium: 'from-yellow-500/20 to-amber-500/20',
    High: 'from-red-500/20 to-rose-500/20',
  };

  return (
    <div className="gradient-mesh min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-400 transition-colors mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="font-display text-3xl font-bold text-white">Analysis Result</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/upload" className="btn-secondary text-sm !px-4 !py-2">
              🔄 Re-test
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-slide-up">
          {/* Left: Image + Disease */}
          <div className="lg:col-span-2 space-y-6">
            {/* Disease Result Card */}
            <div className={`glass-card p-6 relative overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${severityColors[prediction.severity] || ''} opacity-30`}></div>
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  {/* Image */}
                  <div className="w-full sm:w-48 h-48 rounded-xl overflow-hidden bg-black/30 flex-shrink-0">
                    <img
                      src={`http://localhost:5000${prediction.imagePath}`}
                      alt="Crop"
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h2 className="text-2xl font-bold text-white">{prediction.diseaseName}</h2>
                      <SeverityBadge severity={prediction.severity} />
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-400 mb-4">
                      <span className="px-3 py-1 bg-white/5 rounded-full capitalize">🌱 {prediction.cropStage}</span>
                      <span className="px-3 py-1 bg-white/5 rounded-full">📊 {Math.round(prediction.confidence * 100)}% confidence</span>
                      <span className="px-3 py-1 bg-white/5 rounded-full">
                        📅 {new Date(prediction.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-primary-400">💊</span> Treatment & Risk Reduction
              </h3>
              {prediction.suggestions && prediction.suggestions.length > 0 ? (
                <div className="space-y-3">
                  {prediction.suggestions.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-6 h-6 bg-primary-500/20 rounded-full flex items-center justify-center text-xs text-primary-400 font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed">{tip}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No treatment suggestions available.</p>
              )}
            </div>
          </div>

          {/* Right: Confidence + Actions */}
          <div className="space-y-6">
            {/* Confidence */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4 text-center">Confidence Score</h3>
              <ConfidenceChart confidence={prediction.confidence} />
            </div>

            {/* Actions */}
            <div className="glass-card p-6 space-y-3">
              <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
              <button
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {downloading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Generating...
                  </>
                ) : (
                  <>📄 Download PDF Report</>
                )}
              </button>
              <Link to="/upload" className="btn-secondary w-full flex items-center justify-center gap-2">
                🔄 Analyze Another Image
              </Link>
              <button
                onClick={handleDelete}
                className="w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 transition-all"
              >
                🗑️ Delete This Result
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
