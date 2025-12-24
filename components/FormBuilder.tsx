import React, { useMemo, useEffect } from 'react';
import { Template, FormData } from '../types';

interface FormBuilderProps {
  template: Template;
  formData: FormData;
  onChange: (key: string, value: string) => void;
  onPrint: () => void;
}

export const FormBuilder: React.FC<FormBuilderProps> = ({ template, formData, onChange, onPrint }) => {
  
  const baseFields = useMemo(() => {
    const regex = /{{([\w]+)}}/g;
    const matches = Array.from(template.content.matchAll(regex));
    return Array.from(new Set(matches.map(m => m[1])));
  }, [template.content]);

  const allFields = useMemo(() => {
    if (template.id !== 'catatan_perubahan_data_v2') return baseFields;
    
    const mainCat = formData['Main_Category'] || 'perubahan';
    const jenis = formData['Jenis_Perubahan'] || 'nama';
    const pihak = formData['Pihak_Berubah'] || 'suami';
    
    const extraFields: string[] = [];
    
    if (mainCat === 'duplikat') {
      extraFields.push('Polsek_Asal', 'No_Polisi', 'Tgl_Polisi');
    } else {
      if (jenis === 'nama' || jenis === 'keduanya') extraFields.push('No_PA', 'Tgl_PA', 'Penerbit_PA');
      if (jenis === 'ttl' || jenis === 'keduanya') extraFields.push('No_KK', 'Tgl_KK', 'Penerbit_KK');
      
      if (pihak === 'suami' || pihak === 'keduanya') {
        if (jenis === 'nama' || jenis === 'keduanya') extraFields.push('Nama_Suami_Lama', 'Nama_Suami_Baru');
        if (jenis === 'ttl' || jenis === 'keduanya') extraFields.push('TTL_Suami_Lama', 'TTL_Suami_Baru');
      }
      
      if (pihak === 'istri' || pihak === 'keduanya') {
        if (jenis === 'nama' || jenis === 'keduanya') extraFields.push('Nama_Istri_Lama', 'Nama_Istri_Baru');
        if (jenis === 'ttl' || jenis === 'keduanya') extraFields.push('TTL_Istri_Lama', 'TTL_Istri_Baru');
      }
    }
    
    const systemFields = ['Header_Rujukan', 'Suffix_Header', 'Section_Suami', 'Section_Istri', 'Isi_Catatan_Duplikat'];
    const combined = [...extraFields, ...baseFields.filter(f => !systemFields.includes(f))];
    return Array.from(new Set(combined));
  }, [template.id, formData['Main_Category'], formData['Jenis_Perubahan'], formData['Pihak_Berubah'], baseFields]);

  const handlePihakChange = (newPihak: string) => {
    onChange('Pihak_Berubah', newPihak);
  };

  const handleJenisChange = (newJenis: string) => {
    onChange('Jenis_Perubahan', newJenis);
  };

  useEffect(() => {
    if (template.id !== 'catatan_perubahan_data_v2') return;

    const mainCategory = formData['Main_Category'] || 'perubahan';
    
    if (mainCategory === 'duplikat') {
      const headerText = `DUPLIKAT INI DIKELUARKAN BERDASARKAN SURAT LAPORAN KEHILANGAN DARI KEPOLISIAN SEKTOR ${formData['Polsek_Asal']?.toUpperCase() || '...'} NO: ${formData['No_Polisi']?.toUpperCase() || '...'} TANGGAL ${formData['Tgl_Polisi']?.toUpperCase() || '...'}`;
      if (formData['Header_Rujukan'] !== headerText) onChange('Header_Rujukan', headerText);
      if (formData['Suffix_Header'] !== '') onChange('Suffix_Header', '');
      
      const labelDuplikat = '<div class="text-center mt-4">--- DUPLIKAT ---</div>';
      if (formData['Isi_Catatan_Duplikat'] !== labelDuplikat) {
        onChange('Isi_Catatan_Duplikat', labelDuplikat);
      }
      if (formData['Section_Suami'] !== '') onChange('Section_Suami', '');
      if (formData['Section_Istri'] !== '') onChange('Section_Istri', '');
      return;
    }

    if (formData['Suffix_Header'] !== ', BAHWA:') onChange('Suffix_Header', ', BAHWA:');

    const jenis = formData['Jenis_Perubahan'] || 'nama';
    let header = '';
    const noPA = formData['No_PA']?.toUpperCase() || '...';
    const tglPA = formData['Tgl_PA']?.toUpperCase() || '...';
    const pbtPA = formData['Penerbit_PA']?.toUpperCase() || '...';
    const noKK = formData['No_KK']?.toUpperCase() || '...';
    const tglKK = formData['Tgl_KK']?.toUpperCase() || '...';
    const pbtKK = formData['Penerbit_KK']?.toUpperCase() || '...';

    if (jenis === 'nama') {
      header = `BERDASARKAN PUTUSAN PENGADILAN AGAMA NO: ${noPA}, TANGGAL: ${tglPA}, PENERBIT: ${pbtPA}`;
    } else if (jenis === 'ttl') {
      header = `BERDASARKAN KARTU KELUARGA NO: ${noKK}, TANGGAL: ${tglKK}, PENERBIT: ${pbtKK}`;
    } else {
      header = `BERDASARKAN PUTUSAN PENGADILAN AGAMA NO: ${noPA}, TANGGAL: ${tglPA}, PENERBIT: ${pbtPA} DAN KARTU KELUARGA NO: ${noKK}, TANGGAL: ${tglKK}, PENERBIT: ${pbtKK}`;
    }
    if (formData['Header_Rujukan'] !== header) onChange('Header_Rujukan', header);

    const pihak = formData['Pihak_Berubah'] || 'suami';
    const createSection = (labelPihak: string, prefix: string) => {
      let title = '';
      if (jenis === 'nama') title = `NAMA ${labelPihak} BERUBAH:`;
      else if (jenis === 'ttl') title = `TEMPAT TANGGAL LAHIR ${labelPihak} BERUBAH:`;
      else title = `NAMA & TEMPAT TANGGAL LAHIR ${labelPihak} BERUBAH:`;

      let dari = '';
      let menjadi = '';

      if (jenis === 'nama') {
        dari = formData[`Nama_${prefix}_Lama`]?.toUpperCase() || '...';
        menjadi = formData[`Nama_${prefix}_Baru`]?.toUpperCase() || '...';
      } else if (jenis === 'ttl') {
        dari = formData[`TTL_${prefix}_Lama`]?.toUpperCase() || '...';
        menjadi = formData[`TTL_${prefix}_Baru`]?.toUpperCase() || '...';
      } else {
        dari = `${formData[`Nama_${prefix}_Lama`]?.toUpperCase() || '...'}, ${formData[`TTL_${prefix}_Lama`]?.toUpperCase() || '...'}`;
        menjadi = `${formData[`Nama_${prefix}_Baru`]?.toUpperCase() || '...'}, ${formData[`TTL_${prefix}_Baru`]?.toUpperCase() || '...'}`;
      }

      return `
        <div class="mb-4">
          ${title}<br>
          <div class="flex">
            <span style="display: inline-block; width: 18mm;">DARI</span>
            <span>: ${dari}</span>
          </div>
          <div class="flex">
            <span style="display: inline-block; width: 18mm;">MENJADI</span>
            <span>: ${menjadi}</span>
          </div>
        </div>`;
    };

    const secSuami = (pihak === 'suami' || pihak === 'keduanya') ? createSection('SUAMI', 'Suami') : '';
    const secIstri = (pihak === 'istri' || pihak === 'keduanya') ? createSection('ISTRI', 'Istri') : '';

    if (formData['Section_Suami'] !== secSuami) onChange('Section_Suami', secSuami);
    if (formData['Section_Istri'] !== secIstri) onChange('Section_Istri', secIstri);
    if (formData['Isi_Catatan_Duplikat'] !== '') onChange('Isi_Catatan_Duplikat', '');

  }, [
    template.id, formData['Main_Category'], formData['Jenis_Perubahan'], formData['Pihak_Berubah'],
    formData['No_PA'], formData['Tgl_PA'], formData['Penerbit_PA'], formData['No_KK'], formData['Tgl_KK'], formData['Penerbit_KK'],
    formData['Nama_Suami_Lama'], formData['Nama_Suami_Baru'], formData['TTL_Suami_Lama'], formData['TTL_Suami_Baru'],
    formData['Nama_Istri_Lama'], formData['Nama_Istri_Baru'], formData['TTL_Istri_Lama'], formData['TTL_Istri_Baru'],
    formData['Polsek_Asal'], formData['No_Polisi'], formData['Tgl_Polisi']
  ]);

  return (
    <div className="p-5 pb-20 space-y-6">
      {/* SEKSI PENOMORAN SURAT - KHUSUS TEMPLATE YANG MENGGUNAKAN NOMOR SURAT */}
      {(baseFields.includes('Nomor_Surat') || template.id === 'catatan_perubahan_data_v2') && (
        <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 shadow-sm space-y-4">
          <h3 className="text-indigo-700 font-black text-xs uppercase tracking-widest">PENOMORAN SURAT</h3>
          
          <div className="flex gap-4">
            <div className="w-1/3">
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">NO. URUT</label>
              <input
                type="text"
                value={formData['Nomor_Urut'] || ''}
                onChange={(e) => onChange('Nomor_Urut', e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="001"
              />
            </div>
            <div className="flex-1">
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">KODE SURAT</label>
              <div className="flex p-1 bg-white border border-slate-200 rounded-xl">
                {['PW.01', 'OT.01', 'OO.01'].map(kode => (
                  <button
                    key={kode}
                    onClick={() => onChange('Kode_Surat', kode)}
                    className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${formData['Kode_Surat'] === kode ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {kode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-indigo-100/30 p-3 rounded-lg border border-indigo-100">
             <label className="block text-[9px] font-black text-indigo-400 mb-1 uppercase tracking-tighter">PREVIEW FORMAT NOMOR:</label>
             <div className="text-indigo-700 font-mono text-sm break-all font-bold">
               {formData['Nomor_Surat'] || '---'}
             </div>
          </div>
        </div>
      )}

      {/* KONTROL KHUSUS CATATAN PERUBAHAN */}
      {template.id === 'catatan_perubahan_data_v2' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
            <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest">1. Kategori Catatan</label>
            <div className="flex gap-2">
              <button onClick={() => onChange('Main_Category', 'perubahan')} className={`flex-1 py-2.5 text-[11px] font-black rounded-lg border transition-all uppercase ${formData['Main_Category'] !== 'duplikat' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>Perubahan BN</button>
              <button onClick={() => onChange('Main_Category', 'duplikat')} className={`flex-1 py-2.5 text-[11px] font-black rounded-lg border transition-all uppercase ${formData['Main_Category'] === 'duplikat' ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>Duplikat BN</button>
            </div>
          </div>

          {formData['Main_Category'] !== 'duplikat' && (
            <>
              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 shadow-sm">
                <label className="block text-[10px] font-black text-indigo-700 mb-2 uppercase tracking-widest text-center">PIHAK YANG BERUBAH DATA</label>
                <div className="flex gap-2">
                  {['suami', 'istri', 'keduanya'].map(p => (
                    <button key={p} onClick={() => handlePihakChange(p)} className={`flex-1 py-2.5 text-[11px] font-black rounded-lg transition-all uppercase ${formData['Pihak_Berubah'] === p ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-indigo-400 border border-indigo-200 hover:bg-indigo-100'}`}>{p}</button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-[10px] font-black text-slate-500 mb-2 uppercase tracking-widest text-center">JENIS PERUBAHAN</label>
                <div className="flex gap-2">
                  {['nama', 'ttl', 'keduanya'].map(j => (
                    <button key={j} onClick={() => handleJenisChange(j)} className={`flex-1 py-2.5 text-[11px] font-black rounded-lg transition-all uppercase ${formData['Jenis_Perubahan'] === j ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-100'}`}>{j === 'keduanya' ? 'Nama & TTL' : j}</button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* INPUT FIELDS LAINNYA */}
      <div className="space-y-4">
        {allFields.map((key) => {
          // Lewati field penomoran karena sudah dibuat di atas secara manual
          if (['Header_Rujukan', 'Suffix_Header', 'Section_Suami', 'Section_Istri', 'Isi_Catatan_Duplikat', 'Nomor_Surat', 'Nomor_Urut', 'Kode_Surat', 'Main_Category', 'Pihak_Berubah', 'Jenis_Perubahan'].includes(key)) return null;

          const label = key.replace(/_/g, ' ');
          return (
            <div key={key} className="animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">{label}</label>
              <input
                type="text"
                value={formData[key] || ''}
                onChange={(e) => onChange(key, e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all shadow-sm focus:border-indigo-300 placeholder-slate-400"
                placeholder={`Isi ${label.toLowerCase()}...`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};