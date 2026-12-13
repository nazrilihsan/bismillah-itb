import React, { useState } from 'react';
import { Coins, Dices, CircleDot, GitFork, RotateCcw, Play } from 'lucide-react';
import { MathVerificationEngine } from '../services/mathVerificationEngine';
import MathText from './MathText';

export default function InteractiveLab() {
  const [activeTab, setActiveTab] = useState('coin');

  // Coin simulation state
  const [coinCount, setCoinCount] = useState(2);
  const [coinTarget, setCoinTarget] = useState('all_heads');
  const [coinLog, setCoinLog] = useState([]);

  // Dice simulation state
  const [diceCount, setDiceCount] = useState(2);
  const [diceCounts, setDiceCounts] = useState({});
  const [diceTotalRolls, setDiceTotalRolls] = useState(0);

  // Urn ball simulation state
  const [redBalls, setRedBalls] = useState(4);
  const [blueBalls, setBlueBalls] = useState(3);
  const [greenBalls, setGreenBalls] = useState(3);
  const [withReplacement, setWithReplacement] = useState(false);
  const [drawnBalls, setDrawnBalls] = useState([]);

  // Probability tree state
  const [pStage1, setPStage1] = useState(0.6);
  const [pStage2GivenA, setPStage2GivenA] = useState(0.7);
  const [pStage2GivenNotA, setPStage2GivenNotA] = useState(0.3);

  const runCoinTrials = (n) => {
    const next = [];
    for (let t = 0; t < n; t++) {
      let heads = 0;
      const faces = [];
      for (let c = 0; c < coinCount; c++) {
        const isHead = MathVerificationEngine.secureRandomInt(2) === 0;
        if (isHead) heads++;
        faces.push(isHead ? 'A' : 'G');
      }
      const matched =
        coinTarget === 'all_heads'
          ? heads === coinCount
          : coinTarget === 'at_least_one_head'
          ? heads >= 1
          : heads === Math.floor(coinCount / 2);
      next.push({ faces: faces.join(''), matched });
    }
    setCoinLog((prev) => [...next, ...prev].slice(0, 2000));
  };

  const coinTheoretical =
    coinTarget === 'all_heads'
      ? Math.pow(0.5, coinCount)
      : coinTarget === 'at_least_one_head'
      ? 1 - Math.pow(0.5, coinCount)
      : MathVerificationEngine.combination(coinCount, Math.floor(coinCount / 2)) * Math.pow(0.5, coinCount);

  const coinMatches = coinLog.filter((item) => item.matched).length;
  const coinEmpirical = coinLog.length > 0 ? coinMatches / coinLog.length : 0;

  const runDiceTrials = (n) => {
    const updated = { ...diceCounts };
    for (let t = 0; t < n; t++) {
      let sum = 0;
      for (let d = 0; d < diceCount; d++) {
        sum += MathVerificationEngine.secureRandomInt(6) + 1;
      }
      updated[sum] = (updated[sum] || 0) + 1;
    }
    setDiceCounts(updated);
    setDiceTotalRolls((prev) => prev + n);
  };

  const totalUrnRemaining = (() => {
    if (withReplacement) return { r: redBalls, b: blueBalls, g: greenBalls };
    let r = redBalls;
    let b = blueBalls;
    let g = greenBalls;
    drawnBalls.forEach((col) => {
      if (col === 'Merah' && r > 0) r--;
      if (col === 'Biru' && b > 0) b--;
      if (col === 'Hijau' && g > 0) g--;
    });
    return { r, b, g };
  })();

  const drawOneBall = () => {
    const { r, b, g } = totalUrnRemaining;
    const tot = r + b + g;
    if (tot <= 0) return;
    const pick = MathVerificationEngine.secureRandomInt(tot);
    const color = pick < r ? 'Merah' : pick < r + b ? 'Biru' : 'Hijau';
    setDrawnBalls((prev) => [...prev, color]);
  };

  const pNotA = +(1 - pStage1).toFixed(4);
  const leafAB = +(pStage1 * pStage2GivenA).toFixed(4);
  const leafANotB = +(pStage1 * (1 - pStage2GivenA)).toFixed(4);
  const leafNotAB = +(pNotA * pStage2GivenNotA).toFixed(4);
  const leafNotANotB = +(pNotA * (1 - pStage2GivenNotA)).toFixed(4);
  const treeTotal = +(leafAB + leafANotB + leafNotAB + leafNotANotB).toFixed(4);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-5">
        {[
          { id: 'coin', label: 'A. Simulasi Koin', icon: Coins },
          { id: 'dice', label: 'B. Simulasi Dadu', icon: Dices },
          { id: 'urn', label: 'C. Bola dalam Kotak', icon: CircleDot },
          { id: 'tree', label: 'D. Diagram Pohon', icon: GitFork }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'coin' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Jumlah Koin</label>
              <select
                value={coinCount}
                onChange={(e) => {
                  setCoinCount(Number(e.target.value));
                  setCoinLog([]);
                }}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
              >
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n} className="dark:bg-slate-900">
                    {n} Koin ($n(S) = {Math.pow(2, n)}$)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">Kejadian Target</label>
              <select
                value={coinTarget}
                onChange={(e) => {
                  setCoinTarget(e.target.value);
                  setCoinLog([]);
                }}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
              >
                <option value="all_heads" className="dark:bg-slate-900">Semua Angka (A)</option>
                <option value="at_least_one_head" className="dark:bg-slate-900">Minimal 1 Angka</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              {[1, 10, 100].map((step) => (
                <button
                  key={step}
                  onClick={() => runCoinTrials(step)}
                  className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-3 text-sm font-semibold"
                >
                  <Play className="w-3.5 h-3.5" /> {step}x
                </button>
              ))}
              <button
                onClick={() => setCoinLog([])}
                title="Reset"
                className="rounded-xl border border-slate-300 dark:border-slate-700 p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Peluang Teoretis $P(A)$</div>
              <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{coinTheoretical.toFixed(4)}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Frekuensi Relatif Empiris ({coinMatches}/{coinLog.length})</div>
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{coinEmpirical.toFixed(4)}</div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500">Selisih $|f_r(A) - P(A)|$</div>
              <div className="text-2xl font-bold">{Math.abs(coinEmpirical - coinTheoretical).toFixed(4)}</div>
            </div>
          </div>

          {coinLog.length > 0 && (
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-3 rounded-xl bg-slate-50 dark:bg-slate-950">
              {coinLog.slice(0, 60).map((item, idx) => (
                <span
                  key={idx}
                  className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${
                    item.matched
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {item.faces}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'dice' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={diceCount}
              onChange={(e) => {
                setDiceCount(Number(e.target.value));
                setDiceCounts({});
                setDiceTotalRolls(0);
              }}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
            >
              <option value={1} className="dark:bg-slate-900">1 Dadu (Hasil 1–6)</option>
              <option value={2} className="dark:bg-slate-900">2 Dadu (Jumlah 2–12)</option>
            </select>
            {[1, 50, 200].map((step) => (
              <button
                key={step}
                onClick={() => runDiceTrials(step)}
                className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-sm font-semibold"
              >
                Lempar {step}x
              </button>
            ))}
            <button
              onClick={() => {
                setDiceCounts({});
                setDiceTotalRolls(0);
              }}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm"
            >
              Reset ({diceTotalRolls} lemparan)
            </button>
          </div>

          <div className="space-y-2">
            {Array.from({ length: diceCount === 1 ? 6 : 11 }, (_, idx) => idx + diceCount).map((val) => {
              const count = diceCounts[val] || 0;
              const pct = diceTotalRolls > 0 ? (count / diceTotalRolls) * 100 : 0;
              const theo =
                diceCount === 1
                  ? (1 / 6) * 100
                  : ((6 - Math.abs(7 - val)) / 36) * 100;
              return (
                <div key={val} className="flex items-center gap-3 text-xs">
                  <span className="w-12 font-mono font-bold">Hasil {val}</span>
                  <div className="flex-1 h-5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 transition-all duration-300"
                      style={{ width: `${Math.min(100, pct * 3)}%` }}
                    />
                  </div>
                  <span className="w-36 text-right font-mono">
                    {pct.toFixed(1)}% (Teori {theo.toFixed(1)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'urn' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-semibold text-rose-600">Bola Merah</label>
              <input
                type="number"
                min={0}
                max={20}
                value={redBalls}
                onChange={(e) => {
                  setRedBalls(Math.max(0, Number(e.target.value)));
                  setDrawnBalls([]);
                }}
                className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-blue-600">Bola Biru</label>
              <input
                type="number"
                min={0}
                max={20}
                value={blueBalls}
                onChange={(e) => {
                  setBlueBalls(Math.max(0, Number(e.target.value)));
                  setDrawnBalls([]);
                }}
                className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-emerald-600">Bola Hijau</label>
              <input
                type="number"
                min={0}
                max={20}
                value={greenBalls}
                onChange={(e) => {
                  setGreenBalls(Math.max(0, Number(e.target.value)));
                  setDrawnBalls([]);
                }}
                className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Mode Pengambilan</label>
              <select
                value={withReplacement ? 'with' : 'without'}
                onChange={(e) => {
                  setWithReplacement(e.target.value === 'with');
                  setDrawnBalls([]);
                }}
                className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-1.5 text-sm"
              >
                <option value="without" className="dark:bg-slate-900">Tanpa Pengembalian</option>
                <option value="with" className="dark:bg-slate-900">Dengan Pengembalian</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={drawOneBall}
              disabled={totalUrnRemaining.r + totalUrnRemaining.b + totalUrnRemaining.g === 0}
              className="rounded-xl bg-indigo-600 disabled:opacity-40 text-white px-4 py-2 text-sm font-semibold"
            >
              Ambil 1 Bola Acak
            </button>
            <button
              onClick={() => setDrawnBalls([])}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm"
            >
              Kembalikan Semua Bola
            </button>
            <span className="text-xs text-slate-500">
              Sisa di kotak: Merah ({totalUrnRemaining.r}), Biru ({totalUrnRemaining.b}), Hijau ({totalUrnRemaining.g})
            </span>
          </div>

          {drawnBalls.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950">
              {drawnBalls.map((col, idx) => (
                <span
                  key={idx}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold text-white ${
                    col === 'Merah' ? 'bg-rose-600' : col === 'Biru' ? 'bg-blue-600' : 'bg-emerald-600'
                  }`}
                >
                  #{idx + 1} {col}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'tree' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="font-semibold">Tahap 1: $P(A) = {pStage1}$</label>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.05}
                value={pStage1}
                onChange={(e) => setPStage1(Number(e.target.value))}
                className="w-full mt-1"
              />
            </div>
            <div>
              <label className="font-semibold">Tahap 2: $P(B \mid A) = {pStage2GivenA}$</label>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.05}
                value={pStage2GivenA}
                onChange={(e) => setPStage2GivenA(Number(e.target.value))}
                className="w-full mt-1"
              />
            </div>
            <div>
              <label className="font-semibold">Tahap 2: $P(B \mid A^c) = {pStage2GivenNotA}$</label>
              <input
                type="range"
                min={0.1}
                max={0.9}
                step={0.05}
                value={pStage2GivenNotA}
                onChange={(e) => setPStage2GivenNotA(Number(e.target.value))}
                className="w-full mt-1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-900">
              <MathText text={`$P(A \cap B) = ${pStage1} \times ${pStage2GivenA} = ${leafAB}$`} />
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <MathText text={`$P(A \cap B^c) = ${pStage1} \times ${(1 - pStage2GivenA).toFixed(2)} = ${leafANotB}$`} />
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <MathText text={`$P(A^c \cap B) = ${pNotA} \times ${pStage2GivenNotA} = ${leafNotAB}$`} />
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
              <MathText text={`$P(A^c \cap B^c) = ${pNotA} \times ${(1 - pStage2GivenNotA).toFixed(2)} = ${leafNotANotB}$`} />
            </div>
          </div>
          <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Verifikasi Aksioma Total Peluang Daun: {leafAB} + {leafANotB} + {leafNotAB} + {leafNotANotB} = {treeTotal}
          </div>
        </div>
      )}
    </div>
  );
}
