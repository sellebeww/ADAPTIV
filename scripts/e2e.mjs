// Tes end-to-end alur utama (Chromium Playwright, memakai build di dist/): jalankan `npm run build` dulu.
// Menelusuri sesi penuh sebagai peserta lalu penilai, memeriksa penalti petunjuk, paspor, verifikasi, dan label data contoh.
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const PORT = 4181;
const BASE = `http://127.0.0.1:${PORT}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(PORT), '--strictPort', '--host', '127.0.0.1'], { stdio: 'ignore' });
process.on('exit', () => server.kill());

for (let i = 0; ; i++) {
  try { if ((await fetch(BASE)).ok) break; } catch { /* belum siap */ }
  if (i > 50) throw new Error('Server preview tidak menyala');
  await new Promise((r) => setTimeout(r, 200));
}

const errors = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
let passed = 0;
const step = async (name, fn) => { await fn(); passed++; console.log(`ok  ${name}`); };
const switchRole = async (label) => {
  await page.getByRole('button', { name: /Ganti peran simulasi/ }).click();
  await page.getByRole('button', { name: label }).first().click();
  await page.waitForTimeout(300);
};

try {
  await step('beranda memuat dan masuk ke demo', async () => {
    await page.goto(BASE);
    await page.getByRole('button', { name: 'Mulai Sekarang' }).first().click();
    await page.getByRole('button', { name: 'Mulai Sesi Baru' }).click();
  });

  await step('prediksi kosong tidak bisa dikunci', async () => {
    const advance = page.locator('main button:enabled', { hasText: /\(Fase \d\)/i });
    for (let phase = 0; phase < 3; phase++) { await advance.first().click(); await page.waitForTimeout(150); }
    const lock = page.getByRole('button', { name: /Kunci & Kirim Prediksi/ });
    await lock.waitFor();
    await page.waitForTimeout(500);
    for (const box of await page.locator('main textarea').all()) await box.fill('   ');
    await page.waitForTimeout(200);
    assert.equal(await lock.isDisabled(), true);
    for (const box of await page.locator('main textarea').all()) await box.fill('Isian prediksi uji');
    await page.getByRole('button', { name: /Kunci & Kirim Prediksi/ }).click();
  });

  await step('membuka satu petunjuk dikonfirmasi lalu tercatat', async () => {
    await page.getByRole('button', { name: 'Buka Petunjuk Ini' }).first().click();
    await page.getByRole('button', { name: 'Ya, Buka Petunjuk' }).click();
    assert.ok(await page.getByText('Petunjuk Terbuka: 1 / 3').isVisible());
  });

  await step('refleksi diisi, lalu fase penilaian', async () => {
    const advance = page.locator('main button:enabled', { hasText: /\(Fase \d\)|^Simpan Refleksi/i });
    await advance.first().click();
    await page.waitForTimeout(200);
    for (const box of await page.locator('main textarea').all()) await box.fill('Refleksi uji');
    await advance.first().click();
    await page.waitForTimeout(200);
  });

  await step('penilai: Kemandirian otomatis turun 4 -> 3 karena satu petunjuk (IA 85)', async () => {
    await page.getByRole('button', { name: 'Ganti ke peran ini' }).click();
    await page.getByText('85 / 100').first().waitFor();
  });

  await step('finalisasi menerbitkan hasil IA 85', async () => {
    await page.getByRole('button', { name: /Terbitkan Paspor/ }).click();
    await page.getByText('Indeks Adaptasi (IA)').first().waitFor();
    const text = await page.locator('main').innerText();
    assert.match(text, /Mahir Beradaptasi/);
    assert.match(text, /\b85\b/);
  });

  await step('paspor terbuka dengan grafik', async () => {
    await page.getByRole('button', { name: /Lihat Paspor Kemampuan Lengkap/ }).click();
    await page.getByText('Lihat data grafik sebagai tabel').waitFor();
  });

  await step('verifikasi: kode valid dan kode asing', async () => {
    await page.goto(`${BASE}?verifikasi=ADAPT-2026-TITL-0891`);
    await page.getByText('Paspor Kemampuan terverifikasi').waitFor();
    await page.goto(`${BASE}?verifikasi=ADAPTIV-TIDAK-ADA`);
    await page.getByText('Kode tidak ditemukan').waitFor();
  });

  await step('dasbor lembaga menandai angka sebagai data contoh', async () => {
    await page.goto(BASE);
    await page.getByRole('button', { name: 'Mulai Sekarang' }).first().click();
    await switchRole(/Admin Lembaga/);
    await page.getByRole('note').filter({ hasText: 'Data contoh' }).waitFor();
  });

  assert.deepEqual(errors, [], `error console: ${errors.join(' | ')}`);
  console.log(`\n${passed} langkah lolos, tanpa error console.`);
} catch (e) {
  console.error(`GAGAL setelah ${passed} langkah:`, e.message);
  await page.screenshot({ path: 'e2e-failure.png' }).catch(() => {});
  process.exitCode = 1;
} finally {
  await browser.close();
  server.kill();
}
