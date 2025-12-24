import React from 'react';
import { Template, FormData } from '../types';

interface LetterPreviewProps {
  template: Template;
  formData: FormData;
}

export const LetterPreview: React.FC<LetterPreviewProps> = ({ template, formData }) => {
  
  const processContent = () => {
    let content = template.content;
    
    content = content.replace(/{{([\w]+)}}/g, (match, key) => {
      const value = formData[key];

      // Daftar field yang merupakan kontainer struktur (tidak boleh ada titik-titik jika kosong)
      const structuralFields = [
        'Section_Suami', 
        'Section_Istri', 
        'Isi_Catatan_Duplikat', 
        'Header_Rujukan'
      ];

      // Jika ini adalah field struktur, kembalikan nilainya apa adanya (atau kosong jika undefined)
      if (structuralFields.includes(key)) {
        return value || '';
      }
      
      // Untuk field input biasa (Nama, TTL, No Surat, dll)
      if (value !== undefined && value !== null && value !== '') {
        return value;
      }
      
      // Jika data input benar-benar kosong, tampilkan placeholder/titik-titik
      return `<span class="bg-yellow-100 text-gray-400 px-1 border-b border-gray-300 border-dashed print:hidden">[${key.replace(/_/g, ' ')}]</span><span class="hidden print:inline">........................................</span>`;
    });

    return content;
  };

  return (
    <div className="h-full flex flex-col items-center bg-gray-500/10">
       <div className="w-full flex justify-between items-center p-4 bg-white border-b border-gray-200 shadow-sm no-print sticky top-0 z-10">
        <h2 className="font-bold text-gray-700 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          Preview Surat (F4)
        </h2>
        <div className="text-xs text-gray-500 italic">
            Tampilan otomatis menyesuaikan F4
        </div>
      </div>
      
      <div className="flex-1 w-full overflow-y-auto p-4 md:p-8 flex justify-center items-start">
        <div 
          id="letter-content"
          className="paper-f4 !text-black text-base leading-relaxed font-serif relative transition-transform origin-top duration-300"
          dangerouslySetInnerHTML={{ __html: processContent() }}
        />
      </div>
    </div>
  );
};