import React, { useState } from 'react';
import { TEMPLATES } from './constants';
import { TemplateGallery } from './components/TemplateGallery';
import { FormBuilder } from './components/FormBuilder';
import { LetterPreview } from './components/LetterPreview';
import { Template, FormData } from './types';

declare const html2pdf: any;

const App: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  
  const currentYear = new Date().getFullYear();
  const currentMonthNumeric = new Date().getMonth() + 1;

  const [formData, setFormData] = useState<FormData>({
    'Tanggal_Surat': new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    'Nomor_Urut': '001',
    'Kode_Surat': 'PW.01',
    'Nomor_Surat': `B-001/KUA.13.20.11/PW.01/${currentMonthNumeric}/${currentYear}`,
    'Tempat_Surat': 'Kwanyar',
    'Nama_Kepala_KUA': 'MOH. CHOTIB, S.AG, M.SI',
    'NIP_Kepala_KUA': '196812021993031003',
    'Main_Category': 'perubahan',
    'Pihak_Berubah': 'suami',
    'Jenis_Perubahan': 'nama',
    'No_PA': '1888/PDT.P/2025/PA.BKL',
    'Tgl_PA': '26-06-2025',
    'Penerbit_PA': 'PENGADILAN AGAMA BANGKALAN',
    'No_KK': '3526-LT-01042014-0023',
    'Tgl_KK': '01-12-2014',
    'Penerbit_KK': 'DISPENDUKCAPIL BANGKALAN',
    'Polsek_Asal': 'Kwanyar',
    'No_Polisi': 'SKTLK/001/I/2025/POLSEK',
    'Tgl_Polisi': '01-01-2025',
    'Alasan_Duplikat': 'Hilang',
    'Pilihan_Catatan': '', 
    'Pihak': 'suami',
    'PA_Asal': 'Bangkalan',
    'Nomer_Keputusan': 'XXXX/Pdt.P/202X/PA.Bkl',
    'Nomer_KK': '3526XXXXXXXXXXXX',
    'Hari_Mengurus': new Date().toLocaleDateString('id-ID', { weekday: 'long' }),
    'Tanggal_Mengurus': new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
  });

  const [isDownloading, setIsDownloading] = useState(false);

  const handleInputChange = (key: string, value: string) => {
    setFormData(prev => {
      const newData = { ...prev, [key]: value };
      
      if (key === 'Nomor_Urut' || key === 'Kode_Surat') {
        const urut = key === 'Nomor_Urut' ? value : prev['Nomor_Urut'];
        const kode = key === 'Kode_Surat' ? value : prev['Kode_Surat'];
        newData['Nomor_Surat'] = `B-${urut}/KUA.13.20.11/${kode}/${currentMonthNumeric}/${currentYear}`;
      }
      
      return newData;
    });
  };

  const handlePrint = () => window.print();

  const handleDownload = async () => {
    const element = document.getElementById('letter-content');
    if (!element) return;
    setIsDownloading(true);

    const opt = {
      margin: 0,
      filename: `${selectedTemplate?.name.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 1.0 },
      html2canvas: { 
        scale: 3, // Cukup tinggi untuk 300dpi, 3.125 sering menyebabkan overflow mikro
        useCORS: true, 
        letterRendering: true,
        backgroundColor: '#ffffff',
        logging: false
      },
      jsPDF: { 
        unit: 'mm', 
        format: [215, 330], 
        orientation: 'portrait',
        compress: true
      },
      pagebreak: { mode: ['css', 'legacy'], avoid: 'tr' }
    };

    try {
        await html2pdf().set(opt).from(element).save();
    } catch (error) {
        console.error("PDF Error:", error);
        alert('Gagal membuat PDF.');
    } finally {
        setIsDownloading(false);
    }
  };

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setFormData(prev => ({ ...prev, 'Pilihan_Catatan': '' }));
  };

  return (
    <div className="h-screen w-full flex flex-col bg-slate-50 overflow-hidden font-sans">
      <header className="bg-white border-b border-slate-200 no-print flex-none h-16 shadow-sm z-50">
        <div className="max-w-[1920px] mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center cursor-pointer group" onClick={() => setSelectedTemplate(null)}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-indigo-200 group-hover:bg-indigo-700 transition-all">S</div>
            <div className="ml-3">
               <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase leading-none">SUSU URAT</h1>
               <p className="text-[10px] font-bold text-indigo-500 tracking-widest uppercase">KUA KWANYAR</p>
            </div>
          </div>
          
          {selectedTemplate && (
            <div className="flex items-center gap-3">
              <button 
                onClick={handleDownload} 
                disabled={isDownloading} 
                className={`px-5 py-2.5 text-white text-sm font-bold rounded-xl transition shadow-lg flex items-center gap-2 ${isDownloading ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-100'}`}
              >
                {isDownloading ? 'Memproses...' : 'Simpan PDF'}
              </button>
              <button onClick={handlePrint} className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-100">
                Cetak Langsung
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {!selectedTemplate ? (
            <div className="w-full overflow-y-auto p-8 bg-slate-50/50">
                 <TemplateGallery templates={TEMPLATES} onSelect={handleTemplateSelect} />
            </div>
        ) : (
            <div className="w-full h-full flex flex-col md:flex-row">
                <div className="w-full md:w-[380px] xl:w-[420px] bg-white border-r border-slate-200 h-full overflow-hidden flex flex-col no-print shadow-xl z-10">
                  <div className="p-5 bg-slate-50/50 border-b border-slate-200">
                      <h2 className="font-bold text-slate-700 truncate">{selectedTemplate.name}</h2>
                  </div>
                  <div className="flex-1 overflow-y-auto">
                    <FormBuilder template={selectedTemplate} formData={formData} onChange={handleInputChange} onPrint={handlePrint} />
                  </div>
                </div>
                <div className="flex-1 h-full bg-slate-200/40 overflow-hidden relative">
                  <LetterPreview template={selectedTemplate} formData={formData} />
                </div>
            </div>
        )}
      </main>
    </div>
  );
};

export default App;