import React from 'react';
import { TEMPLATES } from '../constants';
import { Template } from '../types';

interface TemplateSelectorProps {
  selectedId: string | null;
  onSelect: (template: Template) => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden h-full flex flex-col">
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <h2 className="font-bold text-gray-700 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Pilih Template
        </h2>
      </div>
      <div className="overflow-y-auto flex-1 p-2 space-y-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect(t)}
            className={`w-full text-left p-3 rounded-md transition-all duration-200 border ${
              selectedId === t.id
                ? 'bg-blue-50 border-blue-500 shadow-sm'
                : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-300'
            }`}
          >
            <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
            <div className="text-xs text-gray-500 mt-1">{t.category}</div>
          </button>
        ))}
      </div>
    </div>
  );
};