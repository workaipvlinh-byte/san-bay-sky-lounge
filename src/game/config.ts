// =====================================================
//  CẤU HÌNH GAME "SÂN BAY SKY LOUNGE" - sửa nhỏ thì sửa file này
//  Câu đọc: `F:` giọng nữ (loa sân bay, nhân viên quầy), `M:` giọng nam (cơ trưởng), `|` tách đoạn.
//  Luật kênh: quà vẫn nhận nhưng KHÔNG đọc tên quà, KHÔNG hiện chữ quà, KHÔNG kêu gọi tặng quà.
// =====================================================

export interface Destination {
  slug: string; // tên file ảnh + file thu âm
  city: string; // chữ trên bảng lật (IN HOA)
  spoken: string; // cách đọc cho giọng máy
  code: string; // mã sân bay
  flight: string; // số chuyến cố định theo thành phố, để câu thu sẵn khớp màn hình
  gate: string;
}

export const DESTINATIONS: Destination[] = [
  { slug: 'da-nang', city: 'ĐÀ NẴNG', spoken: 'Đà Nẵng', code: 'DAD', flight: 'SL 427', gate: 'A4' },
  { slug: 'phu-quoc', city: 'PHÚ QUỐC', spoken: 'Phú Quốc', code: 'PQC', flight: 'SL 512', gate: 'B2' },
  { slug: 'tokyo', city: 'TOKYO', spoken: 'Tô-ki-ô', code: 'HND', flight: 'SL 630', gate: 'A7' },
  { slug: 'seoul', city: 'SEOUL', spoken: 'Xơ-un', code: 'ICN', flight: 'SL 241', gate: 'C3' },
  { slug: 'paris', city: 'PARIS', spoken: 'Pa-ri', code: 'CDG', flight: 'SL 805', gate: 'B5' },
  { slug: 'cairo', city: 'CAIRO', spoken: 'Cai-rô', code: 'CAI', flight: 'SL 389', gate: 'A1' },
  { slug: 'rome', city: 'ROME', spoken: 'Rô-ma', code: 'FCO', flight: 'SL 716', gate: 'C8' },
];

export const imageOf = (d: Destination) => `/assets/canh/${d.slug}.webp`;

export const GAME = {
  title: 'SÂN BAY SKY LOUNGE',
  defaultChannelName: 'Sky Lounge',
  voice: 'F' as 'M' | 'F',

  // ---------- Vòng chơi ----------
  seats: 50,
  boardingSeconds: 75, // hết giờ thì cất cánh dù chưa đủ khách (live vắng không bị kẹt)
  takeoffSeconds: 6,
  arrivalSeconds: 8,
  boardEveryMs: 1300, // quầy làm thủ tục 1 khách mỗi 1,3 giây
  finalCallAt: 36, // từ 36/50 khách hoặc còn 20 giây thì "GỌI LẦN CUỐI"
  finalCallSecondsLeft: 20,
  // Ai tương tác trong 5 phút gần nhất thì tự được xếp hàng cho chuyến sau
  activeWindowMs: 5 * 60_000,

  // Gõ chữ này thì được lên trước (so sánh không dấu, không hoa thường, cả câu chỉ có chữ này)
  priorityKeywords: ['me'],

  // ---------- Tim ----------
  likesPerRain: 500, // cả phòng thả đủ 500 tim thì mưa bưu thiếp
  // Quà to (tính âm thầm, không hiện, không đọc) cũng làm mưa bưu thiếp
  bigGiftCoins: 99,

  // ---------- Chữ trên màn hình ----------
  ecoHint: 'Vào live là có vé',
  ecoHint2: 'Gõ "me" để lên trước',
  bizHint: 'Hành khách đặc biệt',
  bizHint2: 'Thả tim để nâng hạng',

  staffBubbles: [
    'Mời người tiếp theo!',
    'Cho mình xem vé nhé!',
    'Chào mừng lên máy bay!',
    'Chúc bạn bay vui vẻ!',
    'Xong rồi, mời qua cổng!',
    'Thượng lộ bình an!',
  ],

  // ---------- Giọng đọc ----------
  // f = mã chuyến (SL 427), city = tên đọc, gate = cổng
  lineGateOpen: (f: string, city: string, gate: string) =>
    `F: Xin chú ý. Chuyến bay ${f} đi ${city} đang mở cổng tại cửa ${gate}. | Quý khách vào live là có vé, gõ me để lên máy bay trước nha.`,
  lineFinalCall: (f: string, city: string, gate: string) =>
    `F: Thông báo gọi lần cuối cho chuyến bay ${f} đi ${city}. Quý khách vui lòng di chuyển ngay tới cửa ${gate}.`,
  lineTakeoff: 'F: Chuyến bay đã sẵn sàng cất cánh. Quý khách vui lòng thắt dây an toàn.',
  lineArrival: (city: string) => `M: Kính thưa quý khách, chào mừng quý khách đã đến với ${city}.`,
  // Đọc tên 3 hành khách nổi bật (danh dự, không nói lý do)
  lineTop: (names: string) => `M: Cảm ơn ${names} đã bay cùng Sky Lounge hôm nay.`,

  greetEveryMs: 7000,
  namesPerGreeting: 3,
  greeting: (names: string, city: string, more = 0) =>
    more > 0
      ? `F: Chào ${names} và ${more} bạn nữa, vé đi ${city} có rồi nha.`
      : `F: Chào ${names}, vé đi ${city} có rồi nha.`,
  staffLines: ['F: Mời người tiếp theo!', 'F: Chúc bạn bay vui vẻ!', 'F: Thượng lộ bình an!', 'F: Xong rồi, mời qua cổng!'],
  staffLineEveryMs: 20_000,
  rainLine: 'F: ^Mưa bưu thiếp! | Cảm ơn cả nhà thả tim nha.',

  thankFollow: (name: string, kenh: string) => `F: ${kenh} cảm ơn bạn ${name} đã theo dõi kênh nha.`,

  shareReminderEveryMs: 5 * 60_000,
  shareLines: [
    'F: Thấy vui thì bấm chia sẻ live, rủ bạn bè cùng lên máy bay nha.',
    'F: Thêm người là thêm vui, cả nhà bấm chia sẻ live giúp sân bay nhé.',
  ],

  idleAfterMs: 60_000,
  idleLines: [
    'F: Ai mới vào live là có vé rồi nha, gõ me để lên máy bay trước.',
    'F: Cả nhà thả tim cho đầy thanh, đủ tim là có mưa bưu thiếp.',
  ],

  // ---------- Âm thanh (0..1) ----------
  volume: { bgm: 0.35, sfx: 0.6 },
};
