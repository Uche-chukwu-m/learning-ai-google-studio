
import React from 'react';
import type { MagicCardData } from '../types';

interface MagicCardProps {
  card: MagicCardData;
}

const parseRulesText = (text: string) => {
    return text.split('\n').map((line, index) => (
        <p key={index} className="mb-2 last:mb-0">{line}</p>
    ));
};

export const MagicCard: React.FC<MagicCardProps> = ({ card }) => {
  return (
    <div className="w-[320px] h-[448px] bg-gray-800 rounded-2xl border-2 border-gray-600 p-3 flex flex-col shadow-lg shadow-black/50 font-serif">
      {/* Header */}
      <div className="flex justify-between items-center bg-gray-700 rounded-md p-2 -mx-1 -mt-1 mb-2 shadow-inner">
        <h2 className="font-bold text-lg truncate pr-2">{card.name}</h2>
        <p className="font-bold text-lg whitespace-nowrap bg-gray-900/50 px-2 rounded-full">{card.manaCost}</p>
      </div>

      {/* Image */}
      <div className="h-48 bg-black rounded-sm overflow-hidden mb-2 border border-gray-900">
        <img src={card.imageUrl} alt={card.name} className="w-full h-full object-cover" />
      </div>

      {/* Type Line */}
      <div className="bg-gray-700 p-2 rounded-md text-sm font-bold mb-2 shadow-inner flex justify-between items-center">
        <span>{card.typeLine}</span>
        {/* Placeholder for set symbol */}
        <span className="w-5 h-5 bg-purple-500 rounded-full border-2 border-gray-900"></span>
      </div>

      {/* Rules and Flavor Text Box */}
      <div className="bg-gray-900/50 p-2 rounded-md flex-grow text-sm border border-gray-700/50 flex flex-col justify-between overflow-y-auto">
        <div className="text-gray-200">
          {parseRulesText(card.rulesText)}
        </div>
        {card.flavorText && (
          <div className="text-gray-400 italic mt-2 pt-2 border-t border-gray-700/50">
            <p>{card.flavorText}</p>
          </div>
        )}
      </div>

      {/* Power/Toughness */}
      {card.power && card.toughness && (
        <div className="self-end bg-gray-700 rounded-lg px-4 py-1 text-xl font-bold mt-2 shadow-inner">
          <span>{card.power}/{card.toughness}</span>
        </div>
      )}
    </div>
  );
};
