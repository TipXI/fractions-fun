import React, { useState } from 'react';
import { ArrowRight, AlertCircle } from 'lucide-react';

const CustomProblemInput = ({ onStartProblem, mode, setMode }) => {
    const [inputs, setInputs] = useState({
        num1: '',
        den1: '',
        num2: '',
        den2: ''
    });
    const [error, setError] = useState('');

    const handleChange = (field, value) => {
        setInputs(prev => ({ ...prev, [field]: value }));
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const num1 = parseInt(inputs.num1);
        const den1 = parseInt(inputs.den1);
        const num2 = parseInt(inputs.num2);
        const den2 = parseInt(inputs.den2);

        if (isNaN(num1) || isNaN(den1) || isNaN(num2) || isNaN(den2)) {
            setError('Please fill in all fields with numbers.');
            return;
        }

        if (den1 <= 0 || den2 <= 0) {
            setError('Denominators must be greater than 0.');
            return;
        }

        if (den1 !== den2) {
            setError('Denominators must be the same for this game.');
            return;
        }

        onStartProblem({ num1, num2, den: den1 });
    };

    return (
        <div className="bg-white p-8 rounded-3xl shadow-xl border-b-8 border-slate-100 w-full max-w-2xl flex flex-col items-center gap-6">
            <h2 className="text-2xl font-bold text-slate-700">Create Your Own Problem</h2>

            {/* Mode Toggle */}
            <div className="flex bg-slate-200 p-1 rounded-xl w-full max-w-xs mb-2">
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

            <form onSubmit={handleSubmit} className="flex flex-col items-center gap-6 w-full">
                <div className="flex items-center gap-4 md:gap-8 justify-center w-full">
                    {/* Fraction 1 Input */}
                    <div className="flex flex-col items-center gap-2">
                        <input
                            type="number"
                            placeholder="Num"
                            value={inputs.num1}
                            onChange={(e) => handleChange('num1', e.target.value)}
                            className="w-20 h-16 text-center text-2xl font-bold rounded-xl border-4 border-slate-200 focus:border-blue-400 outline-none bg-slate-50"
                        />
                        <div className="w-20 h-1 bg-slate-700 rounded-full"></div>
                        <input
                            type="number"
                            placeholder="Den"
                            value={inputs.den1}
                            onChange={(e) => handleChange('den1', e.target.value)}
                            className="w-20 h-16 text-center text-2xl font-bold rounded-xl border-4 border-slate-200 focus:border-blue-400 outline-none bg-slate-50"
                        />
                    </div>

                    <div className="text-4xl font-black text-slate-300">
                        {mode === 'add' ? '+' : '-'}
                    </div>

                    {/* Fraction 2 Input */}
                    <div className="flex flex-col items-center gap-2">
                        <input
                            type="number"
                            placeholder="Num"
                            value={inputs.num2}
                            onChange={(e) => handleChange('num2', e.target.value)}
                            className="w-20 h-16 text-center text-2xl font-bold rounded-xl border-4 border-slate-200 focus:border-blue-400 outline-none bg-slate-50"
                        />
                        <div className="w-20 h-1 bg-slate-700 rounded-full"></div>
                        <input
                            type="number"
                            placeholder="Den"
                            value={inputs.den2}
                            onChange={(e) => handleChange('den2', e.target.value)}
                            className="w-20 h-16 text-center text-2xl font-bold rounded-xl border-4 border-slate-200 focus:border-blue-400 outline-none bg-slate-50"
                        />
                    </div>
                </div>

                {error && (
                    <div className="text-red-500 font-medium flex items-center gap-2 bg-red-50 px-4 py-2 rounded-lg">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-2xl shadow-[0_4px_0_rgb(147,51,234)] active:shadow-none active:translate-y-1 transition-all text-lg flex items-center gap-2"
                >
                    Start Problem <ArrowRight size={20} />
                </button>
            </form>
        </div>
    );
};

export default CustomProblemInput;
