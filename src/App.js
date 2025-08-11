import React, { useState } from 'react';
import { Calendar, Heart, AlertTriangle, Info } from 'lucide-react';

const CycleTracker = () => {
  const [lastPeriodDate, setLastPeriodDate] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [result, setResult] = useState(null);

  const calculateCycle = () => {
    if (!lastPeriodDate) {
      alert('Please enter your last period start date');
      return;
    }

    const lastPeriod = new Date(lastPeriodDate);
    const today = new Date();
    const daysSinceLastPeriod = Math.floor((today - lastPeriod) / (1000 * 60 * 60 * 24));
    
    // Calculate cycle day
    const currentCycleDay = (daysSinceLastPeriod % cycleLength) + 1;
    
    // Estimate ovulation (typically 14 days before next period)
    const ovulationDay = cycleLength - 14;
    
    // Fertile window (5 days before ovulation + ovulation day + 1 day after)
    const fertileStart = ovulationDay - 5;
    const fertileEnd = ovulationDay + 1;
    
    // Determine current phase
    let phase = '';
    let isHighRisk = false;
    let riskLevel = 'low';
    
    if (currentCycleDay <= periodLength) {
      phase = 'Menstrual Phase';
      riskLevel = 'very-low';
    } else if (currentCycleDay >= fertileStart && currentCycleDay <= fertileEnd) {
      phase = 'Fertile Window';
      isHighRisk = true;
      riskLevel = 'high';
    } else if (currentCycleDay < fertileStart) {
      phase = 'Follicular Phase';
      riskLevel = 'low';
    } else {
      phase = 'Luteal Phase';
      riskLevel = 'low';
    }
    
    // Days until next period
    const daysUntilNextPeriod = cycleLength - currentCycleDay;
    
    // Days until/since ovulation
    const daysToOvulation = ovulationDay - currentCycleDay;
    
    setResult({
      currentCycleDay,
      phase,
      isHighRisk,
      riskLevel,
      daysUntilNextPeriod,
      daysToOvulation,
      ovulationDay,
      fertileStart,
      fertileEnd
    });
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'very-low': return 'text-green-600 bg-green-50';
      case 'low': return 'text-blue-600 bg-blue-50';
      case 'high': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getRiskMessage = (risk) => {
    switch(risk) {
      case 'very-low': return 'Very low chance of pregnancy';
      case 'low': return 'Lower chance of pregnancy';
      case 'high': return 'Higher chance of pregnancy - fertile window';
      default: return 'Unable to determine';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Calendar className="w-8 h-8 text-purple-600 mr-2" />
            <h1 className="text-3xl font-bold text-gray-800">Cycle Tracker</h1>
          </div>
          <p className="text-gray-600">Track your menstrual cycle and fertility awareness</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <Heart className="w-5 h-5 text-pink-500 mr-2" />
              Cycle Information
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Period Start Date
                </label>
                <input
                  type="date"
                  value={lastPeriodDate}
                  onChange={(e) => setLastPeriodDate(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Average Cycle Length (days)
                </label>
                <input
                  type="number"
                  min="21"
                  max="35"
                  value={cycleLength}
                  onChange={(e) => setCycleLength(parseInt(e.target.value))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Typical range: 21-35 days</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Period Length (days)
                </label>
                <input
                  type="number"
                  min="3"
                  max="7"
                  value={periodLength}
                  onChange={(e) => setPeriodLength(parseInt(e.target.value))}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Typical range: 3-7 days</p>
              </div>

              <button
                onClick={calculateCycle}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition duration-200"
              >
                Analyze My Cycle
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Cycle Analysis
            </h2>
            
            {result ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${getRiskColor(result.riskLevel)}`}>
                  <div className="flex items-center mb-2">
                    {result.isHighRisk ? (
                      <AlertTriangle className="w-5 h-5 mr-2" />
                    ) : (
                      <Info className="w-5 h-5 mr-2" />
                    )}
                    <span className="font-semibold">
                      {getRiskMessage(result.riskLevel)}
                    </span>
                  </div>
                  <p className="text-sm">
                    Current phase: {result.phase}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Cycle Day</p>
                    <p className="text-xl font-bold text-gray-800">{result.currentCycleDay}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-600">Next Period In</p>
                    <p className="text-xl font-bold text-gray-800">{result.daysUntilNextPeriod} days</p>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Fertility Window</h3>
                  <p className="text-sm text-blue-700">
                    Days {result.fertileStart}-{result.fertileEnd} of your cycle
                  </p>
                  <p className="text-sm text-blue-700">
                    Estimated ovulation: Day {result.ovulationDay}
                  </p>
                  {result.daysToOvulation > 0 ? (
                    <p className="text-sm text-blue-700">
                      Ovulation in {result.daysToOvulation} days
                    </p>
                  ) : (
                    <p className="text-sm text-blue-700">
                      Ovulation was {Math.abs(result.daysToOvulation)} days ago
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <Calendar className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Enter your cycle information to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Important Disclaimer */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-start">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-2">Important Medical Disclaimer:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>This tool provides educational estimates only and should not replace professional medical advice</li>
                <li>Cycle tracking alone is not a reliable form of contraception</li>
                <li>Many factors can affect fertility and cycle regularity</li>
                <li>Consult with a healthcare provider for personalized guidance on contraception and fertility</li>
                <li>No method except abstinence is 100% effective in preventing pregnancy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return <CycleTracker />;
}

export default App;