export default function ProgressBar({ currentStep, totalSteps, className = '' }) {
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-500">
          Langkah {currentStep + 1} dari {totalSteps}
        </span>
        <span className="text-sm font-semibold gradient-text">{Math.round(progress)}%</span>
      </div>
      <div className="w-full h-2 bg-surface-200 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-primary rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
