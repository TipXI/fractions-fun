import React from 'react';
import VisualAid from './VisualAid';

const FractionDisplay = ({ numerator, denominator, color }) => {
    return (
        <div className="flex flex-col items-center">
            <div className="text-4xl font-bold text-slate-700 flex flex-col items-center">
                <span>{numerator}</span>
                <div className="w-12 h-1 bg-slate-700 my-1 rounded-full"></div>
                <span>{denominator}</span>
            </div>
            <VisualAid numerator={numerator} denominator={denominator} color={color} />
        </div>
    );
};

export default FractionDisplay;
