/** Thứ tiếng của buổi live: BAT-LIVE-EN.bat đặt VITE_LANG=en, file thường là tiếng Việt. Mỗi buổi 1 thứ tiếng. */
export const EN = import.meta.env.VITE_LANG === 'en';
/** Chọn chữ theo thứ tiếng */
export const L = <T,>(vi: T, en: T): T => (EN ? en : vi);
