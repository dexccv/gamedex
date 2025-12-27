/**
 * Logika Pengecekan Kemenangan Slot
 * Mendukung fitur Wild dan Scatter
 */

export class SlotMechanics {
  constructor(config) {
    this.rows = config.rows || 3;
    this.cols = config.cols || 5;
    this.wildSymbol = config.wildSymbol || 'WILD'; // ID simbol Wild
    this.scatterSymbol = config.scatterSymbol || 'SCATTER'; // ID simbol Scatter
  }

  // Cek kemenangan pada satu baris (payline)
  checkPayline(lineSymbols) {
    if (lineSymbols.length === 0) return null;

    let firstSymbol = lineSymbols[0];
    let matchCount = 1;
    let isWildStart = firstSymbol === this.wildSymbol;

    // Jika simbol pertama adalah Wild, simbol penentu adalah simbol non-wild berikutnya
    let targetSymbol = firstSymbol;

    for (let i = 1; i < lineSymbols.length; i++) {
      const current = lineSymbols[i];

      // Tentukan target symbol jika awalnya Wild
      if (isWildStart && current !== this.wildSymbol) {
        targetSymbol = current;
        isWildStart = false;
      }

      // Cek kecocokan (Match jika sama ATAU jika salah satu adalah Wild)
      if (current === targetSymbol || current === this.wildSymbol || targetSymbol === this.wildSymbol) {
        matchCount++;
      } else {
        break; // Putus rantai kemenangan
      }
    }

    // Kembalikan hasil jika ada kemenangan (misal minimal 3 simbol)
    if (matchCount >= 3) {
      return {
        symbol: targetSymbol,
        count: matchCount,
        isWin: true
      };
    }

    return { isWin: false };
  }

  // Cek Scatter (Menang dimanapun posisinya)
  checkScatter(grid) {
    let scatterCount = 0;
    grid.flat().forEach(symbol => {
      if (symbol === this.scatterSymbol) {
        scatterCount++;
      }
    });

    return {
      isWin: scatterCount >= 3, // Misal minimal 3 scatter untuk free spin
      count: scatterCount
    };
  }
}