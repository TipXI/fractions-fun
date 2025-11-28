import React from 'react';

const VisualAid = ({ numerator, denominator, color = "bg-blue-500" }) => {
    return (
        <div className="flex gap-1.5 md:gap-2 justify-center mt-2 flex-wrap max-w-[150px] md:max-w-none">
            {Array.from({ length: denominator }).map((_, index) => (
                <div
                    key={index}
                    className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-slate-300 ${index < numerator ? color : "bg-white"
                        } transition-colors duration-300 shrink-0`}
                />
            ))}
        </div>
    );
};

export default VisualAid;
