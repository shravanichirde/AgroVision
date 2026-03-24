import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { historyAPI } from '../services/api';
import HistoryCard from '../components/HistoryCard';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await historyAPI.getAll();
      setPredictions(res.data);
    } catch (err) {
      setError('Failed to load prediction history.');
    } finally {
      setLoading(false);
    }
  };

  const severityCounts = {
    Low: predictions.filter((p) => p.severity === 'Low').length,
    Medium: predictions.filter((p) => p.severity === 'Medium').length,
    High: predictions.filter((p) => p.severity === 'High').length,
  };

  return (
    <div className="gradient-mesh min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 animate-fade-in">
          <div>
            <h1 className="font-display text-3xl font-bold text-white">
              Welcome back, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p className="text-gray-400 mt-1">Here's an overview of your crop health analyses.</p>
          </div>
          <Link to="/upload" className="btn-primary flex items-center gap-2 w-fit">
            <span>🔍</span> New Scan
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 animate-slide-up">
          <div className="glass-card p-5">
            <div className="text-sm text-gray-500">Total Scans</div>
            <div className="text-2xl font-bold text-white mt-1">{predictions.length}</div>
          </div>
          <div className="glass-card p-5">
            <div className="text-sm text-gray-500">🟢 Low Severity</div>
            <div className="text-2xl font-bold text-green-400 mt-1">{severityCounts.Low}</div>
          </div>
          <div className="glass-card p-5">
            <div className="text-sm text-gray-500">🟡 Medium</div>
            <div className="text-2xl font-bold text-yellow-400 mt-1">{severityCounts.Medium}</div>
          </div>
          <div className="glass-card p-5">
            <div className="text-sm text-gray-500">🔴 High</div>
            <div className="text-2xl font-bold text-red-400 mt-1">{severityCounts.High}</div>
          </div>
        </div>

        {/* History */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-xl font-display font-semibold text-white mb-6">Recent Analyses</h2>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="loader"></div>
            </div>
          ) : error ? (
            <div className="glass-card p-8 text-center">
              <p className="text-red-400">{error}</p>
              <button onClick={fetchHistory} className="btn-secondary mt-4 text-sm">
                Try Again
              </button>
            </div>
          ) : predictions.length === 0 ? (
            <div className="glass-card p-12 text-center">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-lg font-semibold text-white mb-2">No scans yet</h3>
              <p className="text-gray-400 mb-6">Upload your first crop image to get started with disease detection.</p>
              <Link to="/upload" className="btn-primary inline-block">
                🔍 Start Your First Scan
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {predictions.map((prediction) => (
                <HistoryCard
                  key={prediction._id}
                  prediction={prediction}
                  onClick={(id) => navigate(`/result/${id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
