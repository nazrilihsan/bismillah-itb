export const MathVerificationEngine = {
  factorial(n) {
    if (!Number.isInteger(n) || n < 0) return NaN;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  },

  permutation(n, r) {
    if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || r > n) return 0;
    let res = 1;
    for (let i = 0; i < r; i++) res *= n - i;
    return res;
  },

  combination(n, r) {
    if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || r > n) return 0;
    const k = Math.min(r, n - r);
    let num = 1;
    let den = 1;
    for (let i = 1; i <= k; i++) {
      num *= n - k + i;
      den *= i;
    }
    return Math.round(num / den);
  },

  classicalProbability(fav, total) {
    if (total <= 0 || fav < 0 || fav > total) return NaN;
    return fav / total;
  },

  complement(pA) {
    if (pA < 0 || pA > 1) return NaN;
    return 1 - pA;
  },

  unionGeneral(pA, pB, pAandB) {
    return pA + pB - pAandB;
  },

  conditionalProbability(pAandB, pB) {
    if (pB <= 0) return NaN;
    return pAandB / pB;
  },

  expectedFrequency(pA, trials) {
    return pA * trials;
  },

  secureRandomInt(maxExclusive) {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.getRandomValues) {
      const array = new Uint32Array(1);
      window.crypto.getRandomValues(array);
      return array[0] % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  },

  runAuditSuite() {
    const tests = [
      { name: 'Faktorial 5! = 120', pass: this.factorial(5) === 120 },
      { name: 'Permutasi P(7,2) = 42', pass: this.permutation(7, 2) === 42 },
      { name: 'Kombinasi C(10,3) = 120', pass: this.combination(10, 3) === 120 },
      { name: 'Peluang Klasik 4/52 = 1/13', pass: Math.abs(this.classicalProbability(4, 52) - 1 / 13) < 1e-12 },
      { name: 'Komplemen 1 - 1/8 = 7/8', pass: Math.abs(this.complement(1 / 8) - 7 / 8) < 1e-12 },
      { name: 'Inklusi-Eksklusi P(A U B)', pass: Math.abs(this.unionGeneral(13 / 52, 12 / 52, 3 / 52) - 11 / 26) < 1e-12 },
      { name: 'Peluang Bersyarat P(A|B)', pass: Math.abs(this.conditionalProbability(0.24, 0.6) - 0.4) < 1e-12 },
      { name: 'Penjagaan Pembagian Nol P(B)=0', pass: Number.isNaN(this.conditionalProbability(0.2, 0)) },
      { name: 'Frekuensi Harapan (1/12)*360 = 30', pass: this.expectedFrequency(1 / 12, 360) === 30 }
    ];
    return {
      allPassed: tests.every((t) => t.pass),
      tests
    };
  }
};
