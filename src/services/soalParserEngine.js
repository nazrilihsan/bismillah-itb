import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import Tesseract from 'tesseract.js';

// Configure PDF.js worker via CDN matching version
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB safety limit

function detectCategory(text) {
  const lower = text.toLowerCase();
  if (lower.includes('bersyarat') || lower.includes('diketahui')) return 'Peluang Bersyarat';
  if (lower.includes('saling bebas')) return 'Kejadian Saling Bebas';
  if (lower.includes('saling lepas')) return 'Kejadian Saling Lepas';
  if (lower.includes('komplemen') || lower.includes('bukan')) return 'Komplemen';
  if (lower.includes('frekuensi harapan')) return 'Frekuensi Harapan';
  if (lower.includes('permutasi') || lower.includes('susunan')) return 'Permutasi';
  if (lower.includes('kombinasi') || lower.includes('sekaligus')) return 'Kombinasi';
  if (lower.includes('ruang sampel') || lower.includes('titik sampel')) return 'Ruang Sampel';
  return 'Soal Cerita & HOTS';
}

export const SoalParserEngine = {
  parseStructuredText(rawText, sourceName = 'Dokumen') {
    const cleaned = (rawText || '').replace(/\r\n/g, '\n').trim();
    if (!cleaned) return [];

    // Split by numbered question blocks e.g., "1.", "2)", "Soal 3."
    const blocks = cleaned
      .split(/\n(?=\s*(?:Soal\s*)?\d+[.)]\s+)/i)
      .map((b) => b.trim())
      .filter((b) => b.length > 10);

    return blocks.map((block, idx) => {
      const withoutNum = block.replace(/^(?:Soal\s*)?\d+[.)]\s*/i, '').trim();
      const lines = withoutNum.split('\n').map((l) => l.trim()).filter(Boolean);

      const questionLines = [];
      const options = ['', '', '', '', ''];
      let answerLetter = '';
      let explanationText = '';

      lines.forEach((line) => {
        const optMatch = line.match(/^([A-Ea-e])[.)]\s*(.+)$/);
        const ansMatch = line.match(/^(?:Kunci|Jawaban)\s*[:=]\s*([A-Ea-e])/i);
        const expMatch = line.match(/^(?:Pembahasan|Penyelesaian)\s*[:=]\s*(.+)/i);

        if (optMatch) {
          const letterIdx = optMatch[1].toUpperCase().charCodeAt(0) - 65;
          if (letterIdx >= 0 && letterIdx < 5) options[letterIdx] = optMatch[2].trim();
        } else if (ansMatch) {
          answerLetter = ansMatch[1].toUpperCase();
        } else if (expMatch) {
          explanationText = expMatch[1].trim();
        } else if (!answerLetter && !explanationText) {
          questionLines.push(line);
        } else if (explanationText) {
          explanationText += ' ' + line;
        }
      });

      const correctIndex = answerLetter ? answerLetter.charCodeAt(0) - 65 : -1;
      const questionText = questionLines.join(' ').trim() || withoutNum;
      const hasValidOptions = options.filter((o) => o.length > 0).length >= 2;
      const needsManualCheck = !hasValidOptions || correctIndex < 0;

      return {
        tempId: `imp-${Date.now()}-${idx}`,
        question: questionText,
        options: options.map((o, i) => o || `Opsi ${String.fromCharCode(65 + i)} (Periksa)`),
        correctIndex: correctIndex >= 0 ? correctIndex : 0,
        verified: !needsManualCheck,
        needsManualCheck,
        category: detectCategory(questionText),
        difficulty: 'Sedang',
        source: sourceName,
        imageDataUrl: null,
        explanationText: explanationText || 'Belum ada pembahasan otomatis dari file sumber. Silakan lengkapi sebelum menyimpan.'
      };
    });
  },

  async parseFile(file, onProgress = () => {}) {
    if (!file) throw new Error('File tidak ditemukan.');
    if (file.size === 0) throw new Error('File kosong (0 byte).');
    if (file.size > MAX_FILE_BYTES) throw new Error('Ukuran file melebihi batas aman 25 MB.');

    const ext = file.name.split('.').pop().toLowerCase();
    onProgress(`Membaca file ${file.name} (${ext.toUpperCase()})...`);

    if (ext === 'txt' || ext === 'md') {
      const text = await file.text();
      return this.parseStructuredText(text, file.name);
    }

    if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(sheet);
      return rows.map((row, idx) => {
        const qText = String(row.Pertanyaan || row.Question || row.Soal || '').trim();
        const opts = [
          String(row.A || row.OpsiA || '').trim(),
          String(row.B || row.OpsiB || '').trim(),
          String(row.C || row.OpsiC || '').trim(),
          String(row.D || row.OpsiD || '').trim(),
          String(row.E || row.OpsiE || '').trim()
        ];
        const keyRaw = String(row.Kunci || row.Jawaban || row.Answer || '').trim().toUpperCase();
        const correctIndex = ['A', 'B', 'C', 'D', 'E'].indexOf(keyRaw);
        return {
          tempId: `xlsx-${Date.now()}-${idx}`,
          question: qText || `Baris ${idx + 1} (Periksa Pertanyaan)`,
          options: opts.map((o, i) => o || `Opsi ${String.fromCharCode(65 + i)}`),
          correctIndex: correctIndex >= 0 ? correctIndex : 0,
          verified: correctIndex >= 0 && Boolean(qText),
          needsManualCheck: correctIndex < 0 || !qText,
          category: row.Subbab || row.Kategori || detectCategory(qText),
          difficulty: row.Kesulitan || 'Sedang',
          source: file.name,
          imageDataUrl: null,
          explanationText: String(row.Pembahasan || row.Explanation || 'Belum ada pembahasan.')
        };
      });
    }

    if (ext === 'docx') {
      const buf = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer: buf });
      return this.parseStructuredText(result.value, file.name);
    }

    if (ext === 'pdf') {
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      let fullText = '';
      for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
        onProgress(`Mengekstrak halaman PDF ${pageNum}/${pdf.numPages}...`);
        const page = await pdf.getPage(pageNum);
        const content = await page.getTextContent();
        const pageText = content.items.map((item) => item.str).join(' ');
        fullText += '\n' + pageText;
      }
      return this.parseStructuredText(fullText, file.name);
    }

    if (['png', 'jpg', 'jpeg', 'webp'].includes(ext)) {
      onProgress('Menjalankan OCR Tesseract pada gambar soal...');
      const imageDataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
      });
      const ocrRes = await Tesseract.recognize(file, 'ind+eng');
      const parsed = this.parseStructuredText(ocrRes.data.text, file.name);
      if (parsed.length === 0) {
        return [
          {
            tempId: `ocr-${Date.now()}`,
            question: ocrRes.data.text.trim() || 'Soal bergambar (silakan tulis ulang teks pertanyaan)',
            options: ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D', 'Opsi E'],
            correctIndex: 0,
            verified: false,
            needsManualCheck: true,
            category: 'Soal Cerita & HOTS',
            difficulty: 'Sedang',
            source: file.name,
            imageDataUrl,
            explanationText: 'Hasil OCR gambar — wajib diperiksa sebelum disimpan.'
          }
        ];
      }
      return parsed.map((item) => ({ ...item, imageDataUrl, needsManualCheck: true, verified: false }));
    }

    throw new Error(`Format file .${ext} belum didukung.`);
  }
};
