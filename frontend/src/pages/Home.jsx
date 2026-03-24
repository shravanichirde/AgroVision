import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  const features = [
    {
      icon: '📸',
      title: 'Smart Image Analysis',
      description: 'Upload crop images and get instant AI-powered disease detection with high accuracy.',
    },
    {
      icon: '🔬',
      title: 'Disease Identification',
      description: 'Detect 38+ crop diseases across multiple plant species with confidence scoring.',
    },
    {
      icon: '📊',
      title: 'Severity Assessment',
      description: 'Get detailed severity levels and risk assessments for informed decision-making.',
    },
    {
      icon: '💊',
      title: 'Treatment Suggestions',
      description: 'Receive actionable treatment recommendations and risk reduction methods.',
    },
    {
      icon: '📄',
      title: 'PDF Reports',
      description: 'Generate downloadable reports with complete analysis for record-keeping.',
    },
    {
      icon: '📜',
      title: 'Detection History',
      description: 'Track all your past analyses and monitor crop health over time.',
    },
  ];

  return (
    <div className="gradient-mesh min-h-screen">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
            AI-Powered Crop Health Analysis
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">Protect Your </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-primary-300 to-emerald-400">Crops</span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-300 to-gray-400">with </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-400 to-accent-500">AI Intelligence</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Upload an image of your crop and instantly detect diseases, assess severity, 
            and get expert treatment recommendations — all powered by advanced machine learning.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {user ? (
              <Link to="/upload" className="btn-primary text-lg px-8 py-4">
                🔍 Start Analysis
              </Link>
            ) : (
              <>
                <Link to="/signup" className="btn-primary text-lg px-8 py-4">
                  🚀 Get Started Free
                </Link>
                <Link to="/login" className="btn-secondary text-lg px-8 py-4">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 animate-slide-up">
          {[
            { label: 'Disease Classes', value: '38+' },
            { label: 'Crop Species', value: '14+' },
            { label: 'Accuracy', value: '95%+' },
            { label: 'Free to Use', value: '✓' },
          ].map((stat, i) => (
            <div key={i} className="glass-card p-5 text-center">
              <div className="text-2xl font-display font-bold text-primary-400">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-16">
          <h2 className="section-title">How AgroVision Helps You</h2>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Everything you need to keep your crops healthy and productive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="glass-card p-6 group animate-slide-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-32">
        <div className="glass-card p-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-emerald-500/5"></div>
          <div className="relative z-10">
            <h2 className="font-display text-3xl font-bold text-white mb-4">Ready to protect your crops?</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Join thousands of farmers using AI to detect crop diseases early and improve yields.
            </p>
            <Link to={user ? '/upload' : '/signup'} className="btn-primary text-lg px-8 py-4">
              {user ? '🔍 Scan Your Crop' : '🌿 Start Free Today'}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600">
          © 2024 AgroVision • AI-Powered Crop Health Analysis
        </div>
      </footer>
    </div>
  );
}
