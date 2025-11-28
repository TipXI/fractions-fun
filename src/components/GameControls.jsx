import React from 'react';
import { ArrowRight, Check, RefreshCw, AlertCircle } from 'lucide-react';

const GameControls = ({
    userAnswer,
    onAnswerChange,
    onCheck,
    onNext,
    feedback,
    mode,
    setMode
}) => {
    const isCorrect = feedback === 'correct';
    const isIncorrect = feedback === 'incorrect';
    const isWarning = feedback === 'warning';

    return (
        <div className="flex flex-col items-center gap-6 w-full max-w-md">
            {/* Answer Inputs */}
            <div className="flex items-center gap-4">
                <div className="text-2xl font-bold text-slate-600">=</div>
                <div className="flex flex-col items-center gap-2">
                    <input
                        type="number"
                        value={userAnswer.num}
                        onChange={(e) => onAnswerChange('num', e.target.value)}
                        placeholder="?"
                        className={`w-20 h-20 text-center text-3xl font-bold rounded-xl border-4 outline-none transition-all
              ${isIncorrect ? 'border-red-400 bg-red-50' : 'border-slate-300 focus:border-blue-400 focus:bg-blue-50'}
              ${isCorrect ? 'border-green-500 bg-green-50' : ''}
              ${isWarning ? 'border-yellow-400 bg-yellow-50' : ''}
            `}
                        disabled={isCorrect}
                    />
                    <div className="w-20 h-1 bg-slate-300 rounded-full"></div>
                    <input
                        type="number"
                        value={userAnswer.den}
                        onChange={(e) => onAnswerChange('den', e.target.value)}
                        placeholder="?"
                        className={`w-20 h-20 text-center text-3xl font-bold rounded-xl border-4 outline-none transition-all
              ${isIncorrect ? 'border-red-400 bg-red-50' : 'border-slate-300 focus:border-blue-400 focus:bg-blue-50'}
              ${isCorrect ? 'border-green-500 bg-green-50' : ''}
              ${isWarning ? 'border-yellow-400 bg-yellow-50' : ''}
            `}
                        disabled={isCorrect}
                    />
                </div>
            </div>

            {/* Feedback Message */}
            <div className="h-8">
                {isCorrect && (
                    <div className="text-green-600 font-bold text-xl flex items-center gap-2 animate-bounce">
                        <Check size={24} /> Correct! Great job!
                    </div>
                )}
                {isIncorrect && (
                    <div className="text-red-500 font-bold text-xl flex items-center gap-2 animate-pulse">
                        Try again!
                    </div>
                )}
                {isWarning && (
                    <div className="text-yellow-600 font-bold text-sm md:text-base flex items-center gap-2 animate-pulse">
                        <AlertCircle size={20} />
                        The math is right, but you need to simplify!
                    </div>
                )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 w-full">
                {!isCorrect ? (
                    <button
                        onClick={onCheck}
                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_4px_0_rgb(29,78,216)] active:shadow-none active:translate-y-1 transition-all text-xl flex items-center justify-center gap-2"
                    >
                        Check Answer
                    </button>
                ) : (
                    <button
                        onClick={onNext}
                        className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-2xl shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-1 transition-all text-xl flex items-center justify-center gap-2"
                    >
                        Next Question <ArrowRight size={24} />
                    </button>
                )}
            </div>

            {/* Mode Toggle */}
            <div className="flex bg-slate-200 p-1 rounded-xl w-full">
                <button
                    onClick={() => setMode('add')}
                    className={`flex-1 py-2 rounded-lg font-bold transition-all ${mode === 'add' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    Addition (+)
                </button>
                <button
                    onClick={() => setMode('subtract')}
                    className={`flex-1 py-2 rounded-lg font-bold transition-all ${mode === 'subtract' ? 'bg-white shadow-sm text-orange-600' : 'text-slate-500 hover:text-slate-700'
                        }`}
                >
                    Subtraction (-)
                </button>
            </div>
        </div>
    );
};

export default GameControls;
