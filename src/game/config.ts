// =====================================================
//  CẤU HÌNH GAME "SÂN BAY SKY LOUNGE" - sửa nhỏ thì sửa file này
//  Giọng: câu loa / tiếp viên / cơ trưởng = file thu sẵn giọng nữ (public/audio/loa, tools/loa-vieneu.py),
//  câu dưới đây chỉ là dự phòng khi thiếu file. Câu tương tác có tên người xem = `G:` giọng Google. `|` tách đoạn.
//  Luật kênh: quà vẫn nhận nhưng KHÔNG đọc tên quà, KHÔNG hiện chữ quà, KHÔNG kêu gọi tặng quà.
// =====================================================

import DATA from '../data/destinations.json';

// chọn ngẫu nhiên 1 câu: đọc mãi 1 câu nghe như máy
const any = (xs: string[]) => xs[Math.floor(Math.random() * xs.length)];

/** 30 thành phố, sửa ở src/data/destinations.json (script vẽ ảnh + tạo giọng loa cũng đọc file này) */
export interface Destination {
  slug: string; // tên file ảnh + file thu âm
  city: string; // chữ trên bảng lật (IN HOA)
  doc: string; // cách đọc
  code: string; // mã sân bay
  flight: string; // số chuyến cố định theo thành phố, để câu loa thu sẵn khớp màn hình
  gate: string;
}

export const DESTINATIONS: Destination[] = DATA;

export const imageOf = (d: Destination) => `/assets/canh/${d.slug}.webp`;

export const GAME = {
  title: 'SÂN BAY SKY LOUNGE',
  defaultChannelName: 'Sky Lounge',
  voice: 'G' as const, // câu tương tác đọc bằng Google

  // ---------- Vòng chơi ----------
  seats: 50,
  boardingSeconds: 75, // hết giờ thì cất cánh dù chưa đủ khách (live vắng không bị kẹt)
  seatingSeconds: 11, // cảnh khách bay vào ghế trong khoang
  takeoffSeconds: 7, // cảnh máy bay chạy đà trên đường băng
  arrivalSeconds: 8,
  boardEveryMs: 1300, // quầy làm thủ tục 1 khách mỗi 1,3 giây
  finalCallAt: 36, // từ 36/50 khách hoặc còn 20 giây thì "GỌI LẦN CUỐI"
  finalCallSecondsLeft: 20,
  // Ai tương tác trong 5 phút gần nhất thì tự được xếp hàng cho chuyến sau
  activeWindowMs: 5 * 60_000,

  // Bình luận bất kỳ = được lên trước (chỉ tính 1 lần, spam cũng không hơn ai)

  // ---------- Tim ----------
  likesPerRain: 500, // cả phòng thả đủ 500 tim thì mưa bưu thiếp
  // Quà to (tính âm thầm, không hiện, không đọc) cũng làm mưa bưu thiếp
  bigGiftCoins: 99,

  // ---------- Chữ trên màn hình ----------
  ecoHint: 'Vào live là có vé',
  ecoHint2: 'Bình luận để lên trước',
  bizHint: 'Hành khách đặc biệt',
  bizHint2: 'Thả tim để nâng hạng',

  staffBubbles: [
    'Xin mời quý khách tiếp theo!',
    'Quý khách cho em xem vé nhé!',
    'Chào mừng quý khách lên máy bay!',
    'Chúc quý khách bay vui vẻ!',
    'Xong rồi, mời quý khách qua cổng!',
    'Chúc quý khách thượng lộ bình an!',
  ],

  // ---------- Giọng đọc ----------
  // f = mã chuyến (SL 427), city = tên đọc, gate = cổng
  lineGateOpen: (f: string, city: string, gate: string) =>
    `F: Xin chú ý. Chuyến bay ${f} đi ${city} đang mở cổng tại cửa ${gate}. | Quý khách vào live là có vé, bình luận để lên máy bay trước nha.`,
  lineFinalCall: (f: string, city: string, gate: string) =>
    `F: Thông báo gọi lần cuối cho chuyến bay ${f} đi ${city}. Quý khách vui lòng di chuyển ngay tới cửa ${gate}.`,
  lineTakeoff:
    'F: Kính thưa quý khách, chuyến bay chuẩn bị cất cánh. Quý khách vui lòng thắt dây an toàn, dựng thẳng lưng ghế và chuyển điện thoại sang chế độ máy bay. Xin cảm ơn.',
  lineArrival: (city: string) => `F: Kính thưa quý khách, chào mừng quý khách đã đến với ${city}.`,
  // Đọc tên 3 hành khách nổi bật (danh dự, không nói lý do)
  lineTop: (names: string) =>
    any([
      `G: Chuyến này có ${names} đi cùng, cảm ơn cả nhà nha.`,
      `G: Cảm ơn ${names} đã bay chuyến này cùng sân bay nha.`,
      `G: Chuyến này vui nhất là có ${names}. Hẹn cả nhà chuyến sau nha.`,
    ]),

  greetEveryMs: 7000,
  namesPerGreeting: 3,
  greeting: (names: string, city: string, more = 0) => {
    const who = more > 0 ? `${names} và ${more} bạn nữa` : names;
    return any([
      `G: Chào ${who}, vé đi ${city} có rồi nha.`,
      `G: ${who} vào rồi kìa, ra cổng đi ${city} thôi.`,
      `G: Hành khách mới: ${who}. Chuyến này đi ${city} nha.`,
      `G: Ơ, ${who} tới rồi. Vé đi ${city} đây, cầm lấy nha.`,
    ]);
  },
  staffLines: [
    'F: Xin mời quý khách tiếp theo!',
    'F: Chúc quý khách bay vui vẻ!',
    'F: Chúc quý khách thượng lộ bình an!',
    'F: Xong rồi, mời quý khách qua cổng!',
  ],
  staffLineEveryMs: 20_000,
  rainLine: 'F: ^Mưa bưu thiếp! | Cảm ơn cả nhà thả tim nha.',

  thankFollow: (name: string, kenh: string) =>
    any([`G: ${kenh} cảm ơn bạn ${name} đã theo dõi kênh nha.`, `G: ${name} vừa theo dõi kênh, cảm ơn bạn nhiều nha.`]),

  shareReminderEveryMs: 5 * 60_000,
  shareLines: [
    'G: Thấy vui thì chia sẻ live cho bạn bè, rủ thêm người đi chung chuyến nha.',
    'G: Máy bay còn ghế trống đó, chia sẻ live rủ bạn bè lên cùng nha.',
    'G: Thêm người là thêm vui, cả nhà chia sẻ live giúp sân bay nhé.',
  ],

  idleAfterMs: 60_000,
  idleLines: [
    'G: Ai mới vào là có vé luôn rồi nha. Bình luận một câu là được lên trước.',
    'G: Cả nhà thả tim cho đầy thanh, đủ năm trăm tim là có mưa bưu thiếp.',
    'G: Ở lại xem chuyến sau đi đâu nha, ba mươi thành phố lận.',
    'G: Ai muốn ngồi khoang trên thì thả tim nhiều vào, tim càng nhiều ghế càng xịn.',
  ],

  // ---------- Âm thanh (0..1) ----------
  volume: { bgm: 0.35, sfx: 0.6 },
};
