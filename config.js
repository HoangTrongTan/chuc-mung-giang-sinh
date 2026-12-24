/**
 * ============================================================================
 *  CẤU HÌNH THIỆP GIÁNG SINH — CHỈ CẦN CHỈNH CÁC BIẾN CONST DƯỚI ĐÂY
 * ============================================================================
 */

// 1. LINK NHẠC NỀN (Không hardcode — chỉ cần đổi 2 biến const này)
const MUSIC_URL = "./music-background.mp3";
const MUSIC_TITLE = "Giai Điệu Giáng Sinh An Lành";

// 2. ẢNH KỶ NIỆM (Thay bằng đường dẫn file nội bộ hoặc link ảnh của bạn)
const PHOTOS = [
  {
    src: "./assets/tam-noel.jpg",
    caption: "Giáng Sinh thật vui & rạng rỡ nhé Tâm ✨",
    date: "24 • 12 • 2026",
    note: "Chúc Tâm luôn có thật nhiều khoảnh khắc bình yên và vui vẻ như thế này!"
  }
];

// 3. ẢNH MINH HỌA CÁC THẺ
const CARD_ARTWORKS = {
  snowman: "./assets/snowman.svg",
  santaReindeer: "./assets/santa-reindeer.jpg",
  giftBox: "./assets/gift-box.svg"
};

// 4. THÔNG TIN NGƯỜI GỬI & NGƯỜI NHẬN
const SENDER_NAME = "Tớ";
const RECEIVER_NAME = "Tâm";
const HOLIDAY_TAG = "Giáng Sinh 2026";
const TOP_BADGE_TEXT = "Gửi tặng Tâm";
const FOOTER_SIGNATURE = "Chúc Tâm Giáng Sinh an lành • 2026";

// 5. NỘI DUNG BỨC THƯ Ở TRANG 01 (HIỆN RA KHI ẤN CON DẤU SÁP MỞ THƯ)
const LETTER_CONTENT = {
  envelopeTo: "Thiệp Giáng Sinh Gửi Tâm 🎄",
  envelopeSubtitle: "Chúc Cậu Mùa Lễ Hội An Lành & Thật Nhiều Niềm Vui",
  stampLocation: "BẮC CỰC • 24.12",
  sealHint: "Chạm con dấu để mở thư",
  greeting: "Chào Tâm nhé,",
  paragraphs: [
    "Lại một mùa Giáng Sinh nữa đến rồi! Ngoài trời gió đông cũng bắt đầu se lạnh, tớ làm chiếc thiệp nhỏ này để gửi tới cậu một chút không khí Noel thật vui vẻ và ấm áp.",
    "Chúc Tâm một mùa Giáng Sinh thật bình an, luôn giữ được nụ cười tươi, ăn ngon, ngủ đủ giấc và tận hưởng những ngày cuối năm thật nhẹ nhàng, thoải mái.",
    "Mong rằng sang năm mới, mọi kế hoạch và dự định của cậu đều suôn sẻ, gặp nhiều điều may mắn và thật nhiều chuyện vui mỗi ngày nhé!"
  ],
  closing: "Chúc cậu Giáng Sinh an lành,",
  psSecret: "P.S: Cậu kéo xuống dưới nghịch thử mấy thẻ bên dưới nhé, tớ có cài thêm vài hiệu ứng Giáng Sinh vui vui cho cậu bấm chơi đó! 🎄✨"
};

// 6. CÁC THẺ TƯƠNG TÁC — THẺ NGƯỜI TUYẾT (02)
const SNOWMAN_CONFIG = {
  badge: "Bạn Đồng Hành Mùa Đông",
  title: "Chú Người Tuyết Quàng Khăn Đỏ",
  subtitle: "Nhiệm vụ: Gửi thêm chút hơi ấm và năng lượng vui vẻ tới Tâm mùa lễ hội.",
  description: "Trời mùa đông lạnh rồi, cậu nhớ giữ ấm sức khỏe nhé! Chạm đèn lồng, nhận cốc ca cao nóng hoặc lật thẻ cào tuyết xem lời chúc bí mật nào!",
  hugMessages: [
    "Gửi Tâm một ly ca cao nóng nhiều marshmallow cho ấm bụng nhé! ☕✨",
    "Mùa đông lạnh rồi, cậu nhớ mặc áo ấm khi ra ngoài nha! 🧣❄️",
    "Chúc Tâm một mùa Giáng Sinh thật ấm áp và tràn đầy năng lượng tích cực! 🌟",
    "Tặng cậu 1000 điểm vui vẻ để những ngày cuối năm lúc nào cũng thật chill! ⚡🎄",
    "Chú người tuyết nhắn là chúc Tâm luôn vui tươi và gặp thật nhiều may mắn! ⛄😊"
  ],
  scratchSecretTitle: "Lời Chúc Dưới Lớp Tuyết ❄️",
  scratchSecretMessage: "Chúc Tâm một mùa Giáng Sinh thật bình an, ấm áp và thật nhiều tiếng cười. Mong mọi điều tốt lành, thuận lợi và may mắn nhất sẽ luôn ghé thăm cậu trong năm mới nhé!"
};

// 7. CÁC THẺ TƯƠNG TÁC — THẺ ẢNH POLAROID (03)
const GALLERY_CONFIG = {
  badge: "Khoảnh Khắc Mùa Đông",
  title: "Góc Ảnh Giáng Sinh Của Tâm",
  subtitle: "Cậu chạm để đổi câu chúc, tặng sao lấp lánh, thử hiệu ứng mùa đông hoặc dán sticker Noel lên khung ảnh nhé!",
  compliments: [
    "Chúc Tâm lúc nào cũng rạng rỡ và vui vẻ nhé! ✨🎄",
    "Khung ảnh này nhìn siêu chill và bình yên luôn! 🌟📸",
    "Chúc cậu những ngày cuối năm thật thảnh thơi và nhiều niềm vui! ❄️✨",
    "Ánh đèn buổi tối kết hợp tuyết rơi nhìn hợp không khí Noel ghê! 🌆🎄",
    "Chúc Tâm năm mới thêm thật nhiều chuyến đi và kỷ niệm đẹp nhé! 🎞️✨"
  ]
};

// 8. CÁC THẺ TƯƠNG TÁC — THẺ ÔNG GIÀ NOEL & TUẦN LỘC (04)
const SANTA_CONFIG = {
  badge: "Chuyến Xe Bắc Cực",
  title: "Ông Già Noel & Chú Tuần Lộc Mũi Đỏ",
  subtitle: "Cùng vượt qua bầu trời đầy sao để giao những lời chúc tốt lành tới Tâm.",
  santaQuotes: [
    "Ho Ho Ho! Chúc Tâm một mùa Giáng Sinh thật thảnh thơi và nhiều niềm vui! 🎅✨",
    "Tuần lộc mũi đỏ chúc cậu đi đâu cũng gặp may mắn và toàn chuyện vui! 🦌🌟",
    "Ho Ho Ho! Mùa đông lạnh rồi, Tâm nhớ mặc ấm giữ gìn sức khỏe nhé! 🧣❄️",
    "Túi quà của ông hôm nay chở đầy lời chúc bình an và tiếng cười gửi cậu đó! 🎁💫"
  ],
  wishes: [
    "Chúc Tâm luôn có thật nhiều niềm vui nhỏ xinh mỗi ngày và những giấc ngủ thật ngon.",
    "Chúc mọi dự định, công việc và kế hoạch trong năm mới của cậu đều thuận lợi, hanh thông.",
    "Chúc cậu đi đâu cũng gặp toàn người dễ mến, ăn món gì cũng thấy ngon và lúc nào cũng thoải mái.",
    "Chúc Tâm luôn dồi dào sức khỏe, bình an và giữ mãi tinh thần lạc quan, vui tươi.",
    "Chúc cậu một mùa Giáng Sinh trọn vẹn niềm vui và bước sang năm mới thật rực rỡ!"
  ]
};

// 9. CÁC THẺ TƯƠNG TÁC — THẺ HỘP QUÀ LỜI CHÚC CUỐI (05)
const GIFT_CONFIG = {
  badge: "Điều Bất Ngờ Cuối",
  title: "Hộp Quà Lời Chúc Gửi Tâm",
  subtitle: "Rút thử một thẻ chúc may mắn cho mùa Giáng Sinh và năm mới nhé cậu!",
  description: "Chúc Tâm có một đêm Giáng Sinh thật ấm cúng, nhẹ nhàng và đón năm mới với thật nhiều điều tốt đẹp!",
  dateGifts: [
    {
      emoji: "🍀",
      title: "Thẻ May Mắn Cả Năm",
      detail: "Chúc Tâm bước sang năm mới làm gì cũng thuận buồm xuôi gió, gặp nhiều cơ hội tốt lành!"
    },
    {
      emoji: "😄",
      title: "Thẻ Niềm Vui Bất Tận",
      detail: "Chúc cậu mỗi ngày đều có chuyện để mỉm cười, mọi lo âu mệt mỏi đều tan biến hết!"
    },
    {
      emoji: "🌟",
      title: "Thẻ Sức Khỏe & Bình An",
      detail: "Chúc Tâm luôn thật khỏe mạnh, ăn ngon ngủ yên và lúc nào tinh thần cũng tràn đầy năng lượng!"
    },
    {
      emoji: "✨",
      title: "Thẻ Rực Rỡ & Thành Công",
      detail: "Chúc mọi mục tiêu, dự định cậu ấp ủ trong năm mới đều đạt được kết quả thật xứng đáng!"
    },
    {
      emoji: "🎄",
      title: "Thẻ Giáng Sinh Thật Chill",
      detail: "Chúc cậu một mùa lễ hội thật thư thái, ấm áp bên gia đình và những người cậu quý mến!"
    }
  ]
};

// 10. CẤU HÌNH TUYẾT RƠI & HIỆU ỨNG 3D
const VISUAL_SETTINGS = {
  initialSnowDensity: "medium", // "soft" | "medium" | "blizzard"
  enable3DByDefault: true,
  enableSoundEffects: true
};
