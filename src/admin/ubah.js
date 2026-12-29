/** Perubahan bisa berupa nilai baru, atau fungsi (lama) => baru supaya tidak menimpa ketikan yang lebih baru. */
export const terapkan = (perubahan, lama) => (typeof perubahan === 'function' ? perubahan(lama) : perubahan)
