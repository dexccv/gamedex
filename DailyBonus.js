/**
 * Sistem Daily Login Bonus
 * Menggunakan localStorage untuk menyimpan waktu klaim terakhir
 */

export class DailyBonus {
  constructor(bonusAmount = 100) {
    this.bonusAmount = bonusAmount;
    this.storageKey = 'slot_game_last_bonus';
  }

  canClaim() {
    const lastClaim = localStorage.getItem(this.storageKey);
    if (!lastClaim) return true;

    const lastDate = new Date(parseInt(lastClaim));
    const now = new Date();

    // Cek apakah sudah beda hari
    return lastDate.getDate() !== now.getDate() || 
           lastDate.getMonth() !== now.getMonth() || 
           lastDate.getFullYear() !== now.getFullYear();
  }

  claim() {
    if (this.canClaim()) {
      const now = Date.now();
      localStorage.setItem(this.storageKey, now.toString());
      return {
        success: true,
        amount: this.bonusAmount,
        message: `Selamat! Anda mendapatkan bonus harian ${this.bonusAmount} koin!`
      };
    }

    return { success: false, message: "Bonus harian sudah diambil hari ini." };
  }
}