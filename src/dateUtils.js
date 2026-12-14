/** Chuyển 'YYYY-MM-DD' → 'DD/MM/YYYY' để hiển thị cho người dùng */
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

/** Ngày hôm nay dạng 'YYYY-MM-DD' */
export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
