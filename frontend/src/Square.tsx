import React from 'react';

interface SquareProps {
    value: string | null;
    onClick: () => void;
}

export const Square: React.FC<SquareProps> = ({ value, onClick }) => {
    return (
        <button
            className="w-24 h-24 bg-white border-2 border-gray-300 text-4xl font-bold flex items-center justify-center hover:bg-gray-100 focus:outline-none text-black"
            onClick={onClick}
        >
            {value}
        </button>
    );
};
