import { Template } from './types';

// Kop Surat Khusus KUA (Warna hitam dipaksa)
const KOP_SURAT_KUA = `
<div class="flex items-center border-b-4 border-black pb-2 mb-6 gap-4 text-black">
    <div class="w-24 h-24 flex-none flex items-center justify-center">
        <img 
            src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Kementerian_Agama_new_logo.png" 
            alt="Logo Kementerian Agama" 
            class="w-full h-full object-contain"
        />
    </div>
    <div class="text-center flex-1">
        <h3 class="font-bold text-sm tracking-wide">KEMENTERIAN AGAMA REPUBLIK INDONESIA</h3>
        <h2 class="font-bold text-sm tracking-wide">KANTOR KEMENTERIAN AGAMA KABUPATEN BANGKALAN</h2>
        <h1 class="font-bold text-xl tracking-wider uppercase">KANTOR URUSAN AGAMA {{Tempat_Surat}}</h1>
        <p class="text-xs">Jl. Raya Desa Dlemer No.07 Kec.Kwanyar Kab.Bangkalan</p>
        <p class="text-xs text-blue-600">Email : kuakwanyar.1@gmail.com</p>
    </div>
</div>`;

const FOOTER_DASAR_HUKUM = `<p class="mt-8 text-[10px] font-normal uppercase tracking-wider text-black">DASAR HUKUM: PMA NOMOR 22 TAHUN 2024 PASAL 46</p>`;

// Styling khusus catatan: Tahoma, 11px, Tidak Bold, Uppercase
const CATATAN_STYLE = `style="font-family: 'Tahoma', sans-serif; font-size: 11px; font-weight: 400; text-transform: uppercase; margin-left: 70mm; margin-right: 27mm; color: black;"`;

export const TEMPLATES: Template[] = [
  {
    id: 'catatan_perubahan_data_v2',
    name: 'Catatan Perubahan Data (Dinamis)',
    category: 'KUA / Khusus',
    content: `
      <div ${CATATAN_STYLE} class="text-black pt-2 leading-tight">
        <p class="mb-4 text-justify">
          {{Header_Rujukan}}{{Suffix_Header}}
        </p>

        <div class="space-y-4 leading-snug">
          {{Section_Suami}}
          {{Section_Istri}}
          {{Isi_Catatan_Duplikat}}
        </div>

        <div class="flex justify-end mt-12">
          <div class="text-center w-64">
            <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
            <p class="mb-20">Kepala</p>
            <p class="underline">{{Nama_Kepala_KUA}}</p>
            <p>Nip. {{NIP_Kepala_KUA}}</p>
          </div>
        </div>
        ${FOOTER_DASAR_HUKUM}
      </div>`
  },
  {
    id: 'permohonan_duplikat_nikah_paket',
    name: 'Permohonan Duplikat Buku Nikah dan Pengantar Kepolisian',
    category: 'KUA / Nikah',
    content: `
      <div class="text-black">
        <!-- HALAMAN 1: SURAT PERMOHONAN -->
        <div class="font-sans">
          <div class="text-center font-bold underline text-lg mb-8 uppercase">SURAT PERMOHONAN DUPLIKAT BUKU NIKAH</div>
          
          <div class="mb-8">
            <p>Kepada</p>
            <p>Yth. Bpk. Kepala Kantor Urusan Agama</p>
            <p>Kecamatan Kwanyar</p>
            <p>Di- KWANYAR</p>
          </div>
          
          <p class="mb-4">Yang bertanda tangan di bawah ini saya :</p>
          
          <table class="w-full mb-4 ml-2">
            <tr><td class="w-48 py-1">Nama</td><td>: <strong>{{Nama_Pemohon}}</strong></td></tr>
            <tr><td class="w-48 py-1">Tempat dan tanggal lahir</td><td>: {{Tempat_Lahir_Pemohon}}, {{Tanggal_Lahir_Pemohon}}</td></tr>
            <tr><td class="w-48 py-1">Pekerjaan</td><td>: {{Pekerjaan_Pemohon}}</td></tr>
            <tr><td class="w-48 py-1">Alamat</td><td>: {{Alamat_Pemohon}}</td></tr>
          </table>
          
          <p class="mb-2 text-justify leading-relaxed">
            Dengan ini saya mengajukan permohonan kepada bapak untuk dapatnya menerbitkan Duplikat Kutipan Akta Nikah yang <strong>{{Alasan_Duplikat}}</strong> *) atas nama : <strong>{{Nama_Suami}}</strong> Bin <strong>{{Ayah_Suami}}</strong> dengan <strong>{{Nama_Istri}}</strong> Binti <strong>{{Ayah_Istri}}</strong> Nomor : {{Nomor_Akta}} Tanggal {{Tanggal_Nikah}}, Berdasarkan surat laporan kehilangan / surat pengantar desa *) untuk kepentingan Duplikat Nikah.
          </p>
          
          <p class="mb-12 text-justify">Demikian permohonan ini kami buat, atas kesediaannya kami sampaikan terima kasih</p>
          
          <div class="flex justify-end mt-12">
            <div class="text-center w-60">
              <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
              <p class="mb-24">Pemohon,</p>
              <p class="font-bold underline uppercase">{{Nama_Pemohon}}</p>
            </div>
          </div>
        </div>

        <div class="html2pdf__page-break"></div>

        <!-- HALAMAN 2: SURAT KETERANGAN KEPOLISIAN -->
        <div class="font-sans pt-4">
          ${KOP_SURAT_KUA}
          <div class="text-center mb-8">
            <h4 class="font-bold text-lg underline uppercase tracking-wide">SURAT KETERANGAN</h4>
            <p class="uppercase text-lg font-bold">[ {{Nomor_Surat}} ]</p>
          </div>

          <p class="mb-4 text-justify leading-relaxed">
            Yang bertanda tangan dibawah ini Kami Kepala KUA menerangkan bahwa pada hari {{Hari_Mengurus}} tanggal {{Tanggal_Mengurus}}, telah datang ke KUA Kwanyar seorang yang mengaku :
          </p>

          <table class="w-full mb-4 ml-2">
            <tr><td class="w-48 py-1">Nama</td><td>: <strong>{{Nama_Pemohon}}</strong></td></tr>
            <tr><td class="w-48 py-1">Tempat dan tanggal lahir</td><td>: {{Tempat_Lahir_Pemohon}}, {{Tanggal_Lahir_Pemohon}}</td></tr>
            <tr><td class="w-48 py-1">Pekerjaan</td><td>: {{Pekerjaan_Pemohon}}</td></tr>
            <tr><td class="w-48 py-1">Alamat</td><td>: {{Alamat_Pemohon}}</td></tr>
          </table>

          <p class="mb-6 text-justify leading-relaxed">
            Telah memberitahukan tentang <strong>{{Alasan_Duplikat}}</strong> *) Akte Nikah dengan Nomor : <strong>{{Nomor_Akta}}</strong> Tanggal {{Tanggal_Nikah}}. Atas Nama : <strong>{{Nama_Suami}}</strong> Bin <strong>{{Ayah_Suami}}</strong> dengan <strong>{{Nama_Istri}}</strong> Binti <strong>{{Ayah_Istri}}</strong>
          </p>

          <p class="mb-8">Demikian harap menjadi maklum.</p>

          <div class="flex justify-end mt-16">
            <div class="text-left w-60">
              <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
              <p class="mb-24">Kepala,</p>
              <p class="font-bold underline">{{Nama_Kepala_KUA}}</p>
              <p>{{NIP_Kepala_KUA}}</p>
            </div>
          </div>
        </div>
      </div>`
  },
  {
    id: 'iqrar_taukil_wali',
    name: 'Iqrar Taukil Wali Bil Kitabah',
    category: 'KUA / Nikah',
    content: `
      <div class="text-black text-[11px]">
        ${KOP_SURAT_KUA}
        <div class="text-center mb-2">
          <h4 class="font-bold text-lg underline uppercase tracking-wide">IQRAR TAUKIL WALI BIL KITABAH</h4>
          <p>Nomor : {{Nomor_Surat}}</p>
        </div>

        <p class="mb-1 ml-2">Yang bertanda tangan dibawah ini :</p>
        <table class="w-full mb-1 ml-2 border-collapse">
          <tr>
              <td class="w-[55%] align-top pr-2">
                  <table class="w-full">
                      <tr><td class="w-32 py-0.5">Nama</td><td>: <strong>{{Nama_Wali}}</strong></td></tr>
                      <tr><td class="w-32 py-0.5">Tempat Tanggal Lahir</td><td>: {{TTL_Wali}}</td></tr>
                      <tr><td class="w-32 py-0.5">NIK/Paspor</td><td>: {{NIK_Wali}}</td></tr>
                      <tr><td class="w-32 py-0.5">Warganegara</td><td>: {{Warganegara_Wali}}</td></tr>
                      <tr><td class="w-32 py-0.5">Alamat</td><td>: {{Alamat_Wali}}</td></tr>
                  </table>
              </td>
              <td class="w-[45%] align-top">
                  <table class="w-full">
                      <tr><td class="w-24 py-0.5">Bin</td><td>: {{Nama_Ayah_Wali}}</td></tr>
                      <tr><td class="w-24 py-0.5">Agama</td><td>: {{Agama_Wali}}</td></tr>
                      <tr><td class="w-24 py-0.5">Hubungan</td><td>: {{Hubungan_Wali}}</td></tr>
                      <tr><td class="w-24 py-0.5">Pekerjaan</td><td>: {{Pekerjaan_Wali}}</td></tr>
                  </table>
              </td>
          </tr>
        </table>

        <p class="mb-1 ml-2">Sehubungan akan dilaksanakan pernikahan seorang perempuan yang bernama :</p>
        <table class="w-full mb-1 ml-2 border-collapse">
          <tr>
              <td class="w-[55%] align-top pr-2">
                  <table class="w-full">
                      <tr><td class="w-32 py-0.5">Nama</td><td>: <strong>{{Nama_Calon_Istri}}</strong></td></tr>
                      <tr><td class="w-32 py-0.5">Tempat Tanggal Lahir</td><td>: {{TTL_Calon_Istri}}</td></tr>
                      <tr><td class="w-32 py-0.5">NIK/Paspor</td><td>: {{NIK_Calon_Istri}}</td></tr>
                      <tr><td class="w-32 py-0.5">Warganegara</td><td>: {{Warganegara_Calon_Istri}}</td></tr>
                      <tr><td class="w-32 py-0.5">Alamat</td><td>: {{Alamat_Calon_Istri}}</td></tr>
                  </table>
              </td>
              <td class="w-[45%] align-top">
                  <table class="w-full">
                      <tr><td class="w-24 py-0.5">Binti</td><td>: {{Nama_Ayah_Calon_Istri}}</td></tr>
                      <tr><td class="w-24 py-0.5">Agama</td><td>: {{Agama_Calon_Istri}}</td></tr>
                      <tr><td class="w-24 py-0.5">Pekerjaan</td><td>: {{Pekerjaan_Calon_Istri}}</td></tr>
                  </table>
              </td>
          </tr>
        </table>

        <p class="mb-1 text-justify leading-relaxed ml-2">
          Dan saya tidak bisa hadir untuk mewakilkan pernikahannya, maka dengan ini saya iqrar dihadapan saksi-saksi bahwa saya mewakilkan kepada <strong>{{Nama_Penerima_Kuasa_Wali}}</strong>, untuk menikahkan perempuan yang namanya tersebut di atas, dengan seorang laki-laki yang bernama <strong>{{Nama_Calon_Suami}}</strong> Bin <strong>{{Nama_Ayah_Calon_Suami}}</strong> NIK : {{NIK_Calon_Suami}} dengan alamat {{Alamat_Calon_Suami}}, dengan Maskawin <strong>{{Maskawin}}</strong>.
        </p>

        <p class="mb-1 text-justify ml-2 italic">
          Demikian iqrar taukil wali ini saya buat dengan sebenarnya di hadapan dua orang saksi yang namanya tersebut di bawah ini.
        </p>

        <div class="text-center font-bold mb-1 uppercase underline tracking-wider">SAKSI-SAKSI</div>

        <div class="flex w-full mb-1 ml-2 gap-4">
          <div class="w-1/2">
              <p class="font-bold underline mb-1 uppercase">SAKSI I</p>
              <table class="w-full text-[10px]">
                  <tr><td class="w-16">Nama</td><td>: {{Nama_Saksi_1}}</td></tr>
                  <tr><td class="w-16">Umur</td><td>: {{Umur_Saksi_1}}</td></tr>
                  <tr><td class="w-16 text-xs">Alamat</td><td class="text-xs">: {{Alamat_Saksi_1}}</td></tr>
              </table>
              <p class="mt-4 mb-8">Tanda Tangan Saksi I</p>
              <p class="font-bold underline uppercase">{{Nama_Saksi_1}}</p>
          </div>
          <div class="w-1/2">
              <p class="font-bold underline mb-1 uppercase">SAKSI II</p>
              <table class="w-full text-[10px]">
                  <tr><td class="w-16">Nama</td><td>: {{Nama_Saksi_2}}</td></tr>
                  <tr><td class="w-16">Umur</td><td>: {{Umur_Saksi_2}}</td></tr>
                  <tr><td class="w-16 text-xs">Alamat</td><td class="text-xs">: {{Alamat_Saksi_2}}</td></tr>
              </table>
              <p class="mt-4 mb-8">Tanda Tangan Saksi II</p>
              <p class="font-bold underline uppercase">{{Nama_Saksi_2}}</p>
          </div>
        </div>

        <div class="flex justify-between items-start mt-2 px-2">
          <div class="w-[45%]">
              <p class="mb-1">Mengetahui,</p>
              <p class="mb-12">Kepala KUA Kec. {{Tempat_Surat}}</p>
              <p class="font-bold underline">{{Nama_Kepala_KUA}}</p>
              <p>NIP. {{NIP_Kepala_KUA}}</p>
          </div>
          <div class="w-[45%] text-right">
              <p class="mb-1">{{Tempat_Surat}}, {{Tanggal_Surat}} Wali</p>
              <p class="mb-12 text-center">Tanda Tangan</p>
              <p class="font-bold underline text-center uppercase">{{Nama_Wali}}</p>
          </div>
        </div>
      </div>`
  },
  {
    id: 'surat_kuasa_duplikat_nikah',
    name: 'Surat Kuasa (Duplikat Buku Nikah)',
    category: 'KUA / Nikah',
    content: `
      <div class="text-black">
        <div class="text-center mb-8 pt-4">
          <h2 class="font-bold text-xl underline uppercase">SURAT KUASA</h2>
        </div>

        <p class="mb-2">Yang bertanda tangan di bawah ini, saya :</p>
        <table class="w-full mb-2 ml-4">
          <tr><td class="w-40 py-1">Nama</td><td>: <strong>{{Nama_Pemberi_Kuasa}}</strong></td></tr>
          <tr><td class="w-40 py-1">NIK</td><td>: {{NIK_Pemberi_Kuasa}}</td></tr>
          <tr><td class="w-40 py-1">Tempat/Tgl Lahir</td><td>: {{Tempat_Lahir_Pemberi_Kuasa}}, {{Tanggal_Lahir_Pemberi_Kuasa}}</td></tr>
          <tr><td class="w-40 py-1">Alamat</td><td>: {{Alamat_Pemberi_Kuasa}}</td></tr>
          <tr><td colspan="2" class="italic pt-1 text-sm">Selanjutnya disebut sebagai <strong>Pemberi Kuasa</strong></td></tr>
        </table>

        <p class="mb-2 mt-4">Dengan ini menerangkan memberi kuasa kepada :</p>
        <table class="w-full mb-4 ml-4">
          <tr><td class="w-40 py-1">Nama</td><td>: <strong>{{Nama_Penerima_Kuasa}}</strong></td></tr>
          <tr><td class="w-40 py-1">NIK</td><td>: {{NIK_Penerima_Kuasa}}</td></tr>
          <tr><td class="w-40 py-1">Alamat</td><td>: {{Alamat_Penerima_Kuasa}}</td></tr>
          <tr><td colspan="2" class="italic pt-1 text-sm">Selanjutnya disebut sebagai <strong>Penerima Kuasa</strong></td></tr>
        </table>

        <p class="mb-4 text-justify leading-relaxed">
          Bertindak untuk dan atas nama pemberi kuasa mewakili, mengajukan permohonan Duplikat Buku Kutipan Akta Nikah karena <strong>{{Alasan_Duplikat}}</strong> atas nama <strong>{{Nama_Suami}}</strong> bin <strong>{{Nama_Ayah_Suami}}</strong> dengan <strong>{{Nama_Istri}}</strong> binti <strong>{{Nama_Ayah_Istri}}</strong> di Kantor Urusan Agama Kec. {{Tempat_Surat}} dengan Nomor Register Nikah : <strong>{{Nomor_Register_Nikah}}</strong>
        </p>

        <p class="mb-12 text-justify">
          Demikian Surat Kuasa ini dibuat dengan sebenarnya dan dapat dipergunakan sebagaimana mestinya.
        </p>

        <div class="flex justify-between px-4 mt-16">
          <div class="text-center w-56">
              <p class="mb-24">Penerima Kuasa</p>
              <p class="font-bold underline uppercase">{{Nama_Penerima_Kuasa}}</p>
          </div>
          <div class="text-center w-56">
              <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
              <p class="mb-24">Pemberi Kuasa</p>
              <p class="font-bold underline uppercase">{{Nama_Pemberi_Kuasa}}</p>
          </div>
        </div>
      </div>`
  },
  {
    id: 'sk_kua_kwanyar',
    name: 'Surat Keterangan Nikah (Tercatat)',
    category: 'KUA / Nikah',
    content: `
      <div class="text-black">
        ${KOP_SURAT_KUA}
        <div class="text-center mb-6">
          <h4 class="font-bold text-lg underline uppercase tracking-wide">SURAT KETERANGAN</h4>
          <p>Nomor : {{Nomor_Surat}}</p>
        </div>

        <p class="mb-4 text-justify leading-relaxed">
          Yang bertanda tangan di bawah ini Kepala Kantor Urusan Agama Kecamatan {{Tempat_Surat}} Kabupaten Bangkalan dengan ini menyatakan dengan sebenarnya, bahwa :
        </p>

        <table class="w-full mb-2 ml-2">
          <tr><td class="w-40 py-0.5">Nama</td><td>: <strong>{{Nama_Suami}}</strong></td></tr>
          <tr><td class="w-40 py-0.5">Bin</td><td>: {{Nama_Ayah_Suami}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat / tgl Lahir</td><td>: {{Tempat_Lahir_Suami}}, {{Tanggal_Lahir_Suami}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat tinggal</td><td>: {{Alamat_Suami}}</td></tr>
        </table>

        <div class="my-3 font-bold uppercase ml-2 text-sm underline">DENGAN :</div>

        <table class="w-full mb-4 ml-2">
          <tr><td class="w-40 py-0.5">Nama</td><td>: <strong>{{Nama_Istri}}</strong></td></tr>
          <tr><td class="w-40 py-0.5">Binti</td><td>: {{Nama_Ayah_Istri}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat / tgl Lahir</td><td>: {{Tempat_Lahir_Istri}}, {{Tanggal_Lahir_Istri}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat tinggal</td><td>: {{Alamat_Istri}}</td></tr>
        </table>

        <p class="mb-4 text-justify leading-relaxed">
          Kedua Orang tersebut diatas adalah benar-benar pasangan <i><u>suami isteri yang sah</u></i> dan pernikahannya tercatat di Buku Register pada Kantor Urusan Agama Kecamatan {{Tempat_Surat}} Kabupaten Bangkalan dengan :
        </p>

        <table class="w-full mb-4 ml-8">
          <tr><td class="w-40 py-1">Nomor Register</td><td>: {{Nomor_Register}}</td></tr>
          <tr><td class="w-40 py-1">Tanggal Nikah</td><td>: {{Tanggal_Nikah}}</td></tr>
          <tr><td class="w-40 py-1">No. Porporasi</td><td>: {{No_Porporasi}}</td></tr>
        </table>

        <div class="flex justify-end px-4 mt-8">
          <div class="text-left w-60">
              <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
              <p class="mb-20">Kepala</p>
              <p class="font-bold underline uppercase">{{Nama_Kepala_KUA}}</p>
              <p>NIP. {{NIP_Kepala_KUA}}</p>
          </div>
        </div>
      </div>`
  },
  {
    id: 'sk_nikah_tidak_tercatat',
    name: 'Surat Keterangan Nikah (Tidak Tercatat)',
    category: 'KUA / Nikah',
    content: `
      <div class="text-black">
        ${KOP_SURAT_KUA}
        <div class="text-center mb-6">
          <h4 class="font-bold text-lg underline uppercase tracking-wide">SURAT KETERANGAN</h4>
          <p>Nomor : {{Nomor_Surat}}</p>
        </div>

        <p class="mb-4 text-justify leading-relaxed">
          Yang bertanda tangan di bawah ini Kepala Kantor Urusan Agama Kecamatan {{Tempat_Surat}} Kabupaten Bangkalan menerangkan bahwa berdasarkan Surat Keterangan dari Kepala Desa <strong>{{Desa_Asal}}</strong> No. {{Nomor_Surat_Desa}} Bahwa:
        </p>

        <table class="w-full mb-2 ml-2">
          <tr><td class="w-40 py-0.5">Nama</td><td>: <strong>{{Nama_Suami}}</strong></td></tr>
          <tr><td class="w-40 py-0.5">Bin</td><td>: {{Nama_Ayah_Suami}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat / tgl Lahir</td><td>: {{Tempat_Lahir_Suami}}, {{Tanggal_Lahir_Suami}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat tinggal</td><td>: {{Alamat_Suami}}</td></tr>
        </table>

        <div class="my-3 font-bold uppercase ml-2 text-sm underline">DENGAN :</div>

        <table class="w-full mb-4 ml-2">
          <tr><td class="w-40 py-0.5">Nama</td><td>: <strong>{{Nama_Istri}}</strong></td></tr>
          <tr><td class="w-40 py-0.5">Binti</td><td>: {{Nama_Ayah_Istri}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat / tgl Lahir</td><td>: {{Tempat_Lahir_Istri}}, {{Tanggal_Lahir_Istri}}</td></tr>
          <tr><td class="w-40 py-0.5">Tempat tinggal</td><td>: {{Alamat_Istri}}</td></tr>
        </table>

        <p class="mb-4 text-justify leading-relaxed">
          Telah terjadi perkawinan secara Sah pada hari {{Hari_Nikah}}, {{Tanggal_Nikah_Siri}} di Desa {{Desa_Nikah}} {{Tempat_Surat}} Bangkalan. Setelah kami lihat di Register Kantor Urusan Agama Kecamatan {{Tempat_Surat}} Kabupaten Bangkalan ternyata <strong class="italic underline text-lg">Tidak Tercatat</strong>.
        </p>

        <p class="mb-8">Demikian harap menjadi maklum.</p>

        <div class="flex justify-end px-4 mt-8">
          <div class="text-left w-60">
              <p>{{Tempat_Surat}}, {{Tanggal_Surat}}</p>
              <p class="mb-20">Kepala</p>
              <p class="font-bold underline uppercase">{{Nama_Kepala_KUA}}</p>
              <p>NIP. {{NIP_Kepala_KUA}}</p>
          </div>
        </div>
      </div>`
  }
];