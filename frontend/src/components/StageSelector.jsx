export default function StageSelector({ selected, onChange }) {
  const stages = [
    {
      id: 'seed',
      name: 'Seed / Sowing',
      icon: '🌱',
      description: 'Early planting stage',
      color: 'from-green-400 to-emerald-500',
    },
    {
      id: 'growing',
      name: 'Growing',
      icon: '🌿',
      description: 'Active growth phase',
      color: 'from-emerald-400 to-teal-500',
    },
    {
      id: 'harvesting',
      name: 'Harvesting',
      icon: '🌾',
      description: 'Ready for harvest',
      color: 'from-amber-400 to-orange-500',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stages.map((stage) => (
        <button
          key={stage.id}
          onClick={() => onChange(stage.id)}
          className={`relative p-5 rounded-2xl border-2 text-left transition-all duration-300 group
            ${selected === stage.id
              ? 'border-primary-500 bg-primary-500/10 shadow-lg shadow-primary-500/10'
              : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
            }`}
        >
          {selected === stage.id && (
            <div className="absolute top-3 right-3 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}>
            {stage.icon}
          </div>
          <h3 className="font-semibold text-white">{stage.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{stage.description}</p>
        </button>
      ))}
    </div>
  );
}
