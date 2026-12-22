/* Pembentuk kode QR tanpa library dan tanpa internet.
   GE.qr(teks) mengembalikan gambar SVG (data URI), atau '' bila teks kosong atau terlalu panjang (di atas 858 byte).
   Mode byte, koreksi galat L, versi 1 sampai 20. */
window.GE = window.GE || {};
(() => {
  const EC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28];
  const BL = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8];
  const raw = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const a = Math.floor(v / 7) + 2; r -= (25 * a - 10) * a - 55; if (v > 6) r -= 36; } return Math.floor(r / 8); };
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
  const pembagi = n => { const r = Array(n).fill(0); r[n - 1] = 1; let a = 1; for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { r[j] = mul(r[j], a); if (j + 1 < n) r[j] ^= r[j + 1]; } a = mul(a, 2); } return r; };
  const sisa = (d, g) => { const r = g.map(() => 0); d.forEach(b => { const f = b ^ r.shift(); r.push(0); g.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; };
  const MASK = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];

  function matriks(teks) {
    const by = [...new TextEncoder().encode(teks)];
    let v = 1, muat = 0;
    for (; v <= 20; v++) { muat = raw(v) - EC[v] * BL[v]; if (by.length * 8 + 4 + (v < 10 ? 8 : 16) <= muat * 8) break; }
    if (!by.length || v > 20) return null;
    /* data */
    const bit = [], tulis = (n, p) => { for (let i = p - 1; i >= 0; i--) bit.push((n >>> i) & 1); };
    tulis(4, 4); tulis(by.length, v < 10 ? 8 : 16); by.forEach(b => tulis(b, 8));
    tulis(0, Math.min(4, muat * 8 - bit.length)); while (bit.length % 8) bit.push(0);
    const data = []; for (let i = 0; i < bit.length; i += 8) data.push(parseInt(bit.slice(i, i + 8).join(''), 2));
    for (let p = 0xec; data.length < muat; p ^= 0xec ^ 0x11) data.push(p);
    /* blok dan koreksi galat */
    const nb = BL[v], total = raw(v), pendek = nb - total % nb, pj = Math.floor(total / nb) - EC[v], g = pembagi(EC[v]), blok = [];
    for (let i = 0, k = 0; i < nb; i++) { const d = data.slice(k, k += pj + (i < pendek ? 0 : 1)); blok.push({ d, e: sisa(d, g) }); }
    const kata = [];
    for (let i = 0; i <= pj; i++) blok.forEach(b => { if (i < b.d.length) kata.push(b.d[i]); });
    for (let i = 0; i < EC[v]; i++) blok.forEach(b => kata.push(b.e[i]));
    /* pola tetap */
    const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(0)), f = Array.from({ length: n }, () => Array(n).fill(false));
    const set = (x, y, d) => { m[y][x] = d ? 1 : 0; f[y][x] = true; };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(([cx, cy]) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx + dx, y = cy + dy, j = Math.max(Math.abs(dx), Math.abs(dy)); if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, j !== 2 && j !== 4); } });
    if (v > 1) {
      const a = Math.floor(v / 7) + 2, lk = Math.ceil((v * 4 + 4) / (a * 2 - 2)) * 2, ps = [6];
      for (let p = n - 7; ps.length < a; p -= lk) ps.splice(1, 0, p);
      ps.forEach((x, i) => ps.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === a - 1) || (i === a - 1 && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    }
    const format = k => {
      const d = 8 | k; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      const b = (d << 10 | r) ^ 0x5412, t = i => (b >>> i) & 1;
      for (let i = 0; i <= 5; i++) set(8, i, t(i)); set(8, 7, t(6)); set(8, 8, t(7)); set(7, 8, t(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, t(i));
      for (let i = 0; i < 8; i++) set(n - 1 - i, 8, t(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, t(i)); set(8, n - 8, 1);
    };
    format(0);
    if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const a = n - 11 + i % 3, c = Math.floor(i / 3); set(a, c, (b >>> i) & 1); set(c, a, (b >>> i) & 1); } }
    /* isi, zig-zag dari kanan bawah */
    let i = 0;
    for (let kn = n - 1; kn >= 1; kn -= 2) { if (kn === 6) kn = 5; for (let t = 0; t < n; t++) for (let j = 0; j < 2; j++) { const x = kn - j, y = ((kn + 1) & 2) === 0 ? n - 1 - t : t; if (!f[y][x] && i < kata.length * 8) { m[y][x] = (kata[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
    /* pilih topeng dengan penalti terkecil */
    const topeng = k => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!f[y][x] && MASK[k](x, y) === 0) m[y][x] ^= 1; };
    const penalti = () => {
      let p = 0, hitam = 0;
      const baris = a => { let s = 0, l = 1; for (let q = 1; q <= n; q++) { if (q < n && a[q] === a[q - 1]) l++; else { if (l >= 5) s += l - 2; l = 1; } } const t = a.join(''); for (let q = 0; q + 11 <= n; q++) { const c = t.substr(q, 11); if (c === '10111010000' || c === '00001011101') s += 40; } return s; };
      for (let y = 0; y < n; y++) { p += baris(m[y]) + baris(m.map(r => r[y])); m[y].forEach(c => { hitam += c; }); }
      for (let y = 1; y < n; y++) for (let x = 1; x < n; x++) if (m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x] && m[y][x] === m[y - 1][x - 1]) p += 3;
      return p + Math.floor(Math.abs(hitam * 20 - n * n * 10) / (n * n)) * 10;
    };
    let pilih = 0, kecil = Infinity;
    for (let k = 0; k < 8; k++) { topeng(k); format(k); const p = penalti(); if (p < kecil) { kecil = p; pilih = k; } topeng(k); }
    topeng(pilih); format(pilih);
    return m;
  }

  GE.qrMatriks = matriks;
  GE.qr = teks => {
    const m = matriks(String(teks || '').trim()); if (!m) return '';
    const n = m.length + 4; let d = '';
    m.forEach((r, y) => r.forEach((c, x) => { if (c) d += `M${x + 2} ${y + 2}h1v1h-1z`; }));
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#111" d="${d}"/></svg>`);
  };
})();
