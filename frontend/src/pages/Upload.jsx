import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import StageSelector from '../components/StageSelector';
import LoadingSpinner from '../components/LoadingSpinner';
import { predictAPI } from '../services/api';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [cropStage, setCropStage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!file) {
      setError('Please upload an image first.');
      return;
    }
    if (!cropStage) {
      setError('Please select a crop stage.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('cropStage', cropStage);

      const res = await predictAPI.predict(formData);
      navigate(`/result/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner text="Analyzing your crop image..." />;
  }

  return (
    <div className="gradient-mesh min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <h1 className="font-display text-3xl font-bold text-white">New Crop Analysis</h1>
          <p className="text-gray-400 mt-2">Upload a crop image and select the growth stage for disease detection.</p>
        </div>

        <div className="space-y-8 animate-slide-up">
          {/* Step 1: Upload */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm">1</div>
              <h2 className="text-lg font-semibold text-white">Upload Crop Image</h2>
            </div>
            <FileUpload onFileSelect={setFile} selectedFile={file} />
          </div>

          {/* Step 2: Stage */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 font-bold text-sm">2</div>
              <h2 className="text-lg font-semibold text-white">Select Crop Stage</h2>
            </div>
            <StageSelector selected={cropStage} onChange={setCropStage} />
          </div>

          {/* Error */}
          {error && (
            <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm animate-slide-up">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={!file || !cropStage}
            className="btn-primary w-full text-lg py-4 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            🔬 Analyze Crop
          </button>
        </div>
      </div>
    </div>
  );
}
