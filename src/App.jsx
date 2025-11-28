import React, { useState, useEffect } from 'react';
import Confetti from 'react-confetti';
import { Trophy, Star } from 'lucide-react';
import FractionDisplay from './components/FractionDisplay';
import GameControls from './components/GameControls';
import CustomProblemInput from './components/CustomProblemInput';

function App() {
    const [gameMode, setGameMode] = useState('practice'); // 'practice' | 'custom'
    const [isCustomInputting, setIsCustomInputting] = useState(false);
    const [requireSimplification, setRequireSimplification] = useState(false);
    const [mode, setMode] = useState('add'); // 'add' | 'subtract'
    const [score, setScore] = useState(0);
    const [problem, setProblem] = useState({ num1: 1, num2: 1, den: 4 });
    const [userAnswer, setUserAnswer] = useState({ num: '', den: '' });
    const [feedback, setFeedback] = useState('idle'); // 'idle' | 'correct' | 'incorrect'
    const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const generateProblem = () => {
        const den = Math.floor(Math.random() * 9) + 2; // 2 to 10
        let num1, num2;

        if (mode === 'add') {
            // For addition, ensure sum <= den * 2 (keep it somewhat reasonable)
            num1 = Math.floor(Math.random() * den) + 1;
            num2 = Math.floor(Math.random() * den) + 1;
        } else {
            // For subtraction, ensure num1 >= num2
            num1 = Math.floor(Math.random() * den) + 1;
            num2 = Math.floor(Math.random() * num1) + 1; // num2 <= num1
        }

        setProblem({ num1, num2, den });
        setUserAnswer({ num: '', den: '' });
        setFeedback('idle');
    };

    // Generate initial problem and reset when mode changes
    useEffect(() => {
        if (gameMode === 'practice') {
            setIsCustomInputting(false);
            generateProblem();
        } else {
            setIsCustomInputting(true);
        }
    }, [mode, gameMode]);

    const handleCustomProblemStart = (newProblem) => {
        setProblem(newProblem);
        setUserAnswer({ num: '', den: '' });
        setFeedback('idle');
        setIsCustomInputting(false);
    };

    const handleAnswerChange = (field, value) => {
        setUserAnswer(prev => ({ ...prev, [field]: value }));
        setFeedback('idle');
    };

    const gcd = (a, b) => {
        return b === 0 ? a : gcd(b, a % b);
    };

    const checkAnswer = () => {
        const numInput = parseInt(userAnswer.num);
        const denInput = parseInt(userAnswer.den);

        if (isNaN(numInput) || isNaN(denInput)) return;

        let correctNum;
        const correctDen = problem.den;

        if (mode === 'add') {
            correctNum = problem.num1 + problem.num2;
        } else {
            correctNum = problem.num1 - problem.num2;
        }

        // Calculate simplified form
        const commonDivisor = gcd(correctNum, correctDen);
        const simplifiedNum = correctNum / commonDivisor;
        const simplifiedDen = correctDen / commonDivisor;

        // Check if mathematically correct (equivalent fractions)
        // Cross multiplication: numInput * correctDen === denInput * correctNum
        const isMathematicallyCorrect = numInput * correctDen === denInput * correctNum;

        if (isMathematicallyCorrect) {
            if (requireSimplification) {
                // Check if it is fully simplified
                if (numInput === simplifiedNum && denInput === simplifiedDen) {
                    setFeedback('correct');
                    setScore(s => s + 1);
                } else {
                    // Correct value but not simplified
                    setFeedback('warning');
                }
            } else {
                // Simplification not required, just correct value
                setFeedback('correct');
                setScore(s => s + 1);
            }
        } else {
            setFeedback('incorrect');
            setScore(0);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center py-8 font-sans">
            {feedback === 'correct' && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={200} />}

            {/* Header */}
            <header className="w-full max-w-2xl px-4 flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="flex items-center gap-4">
                    <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">
                        Fractions<span className="text-blue-500">Fun</span>
                    </h1>
                    <div className="flex bg-slate-200 p-1 rounded-lg">
                        <button
                            onClick={() => setGameMode('practice')}
                            className={`px-4 py-1 rounded-md text-sm font-bold transition-all ${gameMode === 'practice' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                        >
                            Practice
                        </button>
                        <button
                            onClick={() => setGameMode('custom')}
                            className={`px-4 py-1 rounded-md text-sm font-bold transition-all ${gameMode === 'custom' ? 'bg-white shadow-sm text-purple-600' : 'text-slate-500'}`}
                        >
                            Custom
                        </button>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full text-yellow-700 font-bold shadow-sm">
                        <Trophy size={20} />
                        <span>Streak: {score}</span>
                    </div>

                    <label className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1 rounded-full shadow-sm border border-slate-200">
                        <input
                            type="checkbox"
                            checked={requireSimplification}
                            onChange={(e) => setRequireSimplification(e.target.checked)}
                            className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-xs font-bold text-slate-600">Require Simplification</span>
                    </label>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center w-full max-w-4xl px-4 gap-12">

                {/* Equation Display */}
                {gameMode === 'custom' && isCustomInputting ? (
                    <CustomProblemInput onStartProblem={handleCustomProblemStart} mode={mode} setMode={setMode} />
                ) : (
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-8 bg-white p-6 md:p-8 rounded-3xl shadow-xl border-b-8 border-slate-100 w-full justify-center">
                        <FractionDisplay
                            numerator={problem.num1}
                            denominator={problem.den}
                            color="bg-blue-400"
                        />

                        <div className="text-4xl md:text-5xl font-black text-slate-300 transform rotate-90 md:rotate-0">
                            {mode === 'add' ? '+' : '-'}
                        </div>

                        <FractionDisplay
                            numerator={problem.num2}
                            denominator={problem.den}
                            color={mode === 'add' ? "bg-green-400" : "bg-orange-400"}
                        />
                    </div>
                )}

                {/* Controls */}
                {(!isCustomInputting || gameMode === 'practice') && (
                    <GameControls
                        userAnswer={userAnswer}
                        onAnswerChange={handleAnswerChange}
                        onCheck={checkAnswer}
                        onNext={() => {
                            if (gameMode === 'practice') {
                                generateProblem();
                            } else {
                                setIsCustomInputting(true);
                                setUserAnswer({ num: '', den: '' });
                                setFeedback('idle');
                            }
                        }}
                        feedback={feedback}
                        mode={mode}
                        setMode={setMode}
                    />
                )}

            </main>

            <footer className="mt-auto py-6 text-slate-400 text-sm font-medium">
                Keep practicing to become a Math Wizard! 🧙‍♂️
            </footer>
        </div>
    );
}

export default App;
