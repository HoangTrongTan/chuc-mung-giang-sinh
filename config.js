/**
 * ============================================================================
 *  CẤU HÌNH THIỆP GIÁNG SINH — CHỈ CẦN CHỈNH CÁC BIẾN CONST DƯỚI ĐÂY
 * ============================================================================
 *  Mẹo nhỏ:
 *  - Đặt file ảnh kỷ niệm vào thư mục ./assets/ rồi đổi tên trong GIRLFRIEND_PHOTOS
 *    hoặc dán trực tiếp link ảnh online (https://...).
 *  - Đặt file nhạc MP3 vào thư mục gốc hoặc ./assets/ rồi điền vào MUSIC_URL
 *    hoặc dán link MP3 online. Nếu để trống "", trang sẽ tự động phát hộp nhạc
 *    Giáng Sinh êm dịu tích hợp sẵn!
 * ============================================================================
 */

// 1. LINK NHẠC NỀN (Không hardcode — chỉ cần đổi 2 biến const này)
const MUSIC_URL = "./music-background.mp3";
const MUSIC_TITLE = "Giai Điệu Giáng Sinh An Lành";

// 2. ẢNH KỶ NIỆM (Thay bằng đường dẫn file nội bộ hoặc link ảnh của bạn)
//    - Ảnh đầu tiên [0] cũng tự động được kẹp ghim trên lá thư trang 1 & hộp quà cuối!
//    - Có thể thêm bao nhiêu ảnh tùy thích vào danh sách dưới đây.
const GIRLFRIEND_PHOTOS = [
  {
    src: "./assets/em-yeu.jpg",
    caption: "Một khoảnh khắc siêu chill & rạng rỡ ✨",
    date: "24 • 12 • 2026",
    note: "Bức ảnh này nhìn vừa bình yên vừa sáng bừng cả khung hình luôn đó!"
  }
  // Muốn thêm ảnh nữa chỉ cần bỏ comment đoạn dưới và đổi tên file:
  // ,{
  //   src: "./assets/anh-2.jpg",
  //   caption: "Lưu giữ thêm thật nhiều kỷ niệm vui nhé 🎄",
  //   date: "Mùa Đông 2026",
  //   note: "Chúc em lúc nào cũng giữ được nguồn năng lượng tích cực như thế này!"
  // }
];

// 3. ẢNH MINH HỌA CÁC THẺ (Có sẵn trong ./assets/, bạn cũng có thể thay nếu muốn)
const CARD_ARTWORKS = {
  snowman: "./assets/snowman.svg",
  santaReindeer: "./assets/santa-reindeer.jpg",
  giftBox: "./assets/gift-box.svg"
};

// 4. THÔNG TIN NGƯỜI GỬI & NGƯỜI NHẬN
const SENDER_NAME = "Anh";
const RECEIVER_NAME = "Em";
const HOLIDAY_TAG = "Đêm Giáng Sinh 2026";
const TOP_BADGE_TEXT = "Gửi tặng em";
const FOOTER_SIGNATURE = "Chúc bình an • Giáng Sinh 2026";

// 5. NỘI DUNG BỨC THƯ Ở TRANG 01 (HIỆN RA KHI ẤN CON DẤU SÁP MỞ THƯ)
const LETTER_CONTENT = {
  envelopeTo: "Gửi Em 🎄",
  envelopeSubtitle: "Giáng Sinh An Lành & Thật Nhiều Niềm Vui",
  stampLocation: "BẮC CỰC • 24.12",
  sealHint: "Chạm con dấu để mở thư",
  greeting: "Gửi người bạn nhỏ đáng quý,",
  paragraphs: [
    "Lại một mùa Giáng Sinh nữa gõ cửa rồi. Ngoài kia gió đông bắt đầu se lạnh, nên anh làm chiếc thiệp nhỏ này gửi tới em chút không khí Noel thật vui và ấm áp.",
    "Cảm ơn em vì thời gian qua đã luôn là một người bạn cực kỳ dễ mến, vui tính và mang lại thật nhiều năng lượng tích cực mỗi khi trò chuyện cùng nhau.",
    "Chúc em một mùa lễ hội bình an, luôn giữ được nụ cười tươi tắn, ăn thật ngon, ngủ thật sâu và gặp toàn những điều may mắn, dễ thương trong năm mới nhé!"
  ],
  closing: "Chúc em Giáng Sinh thật vui,",
  psSecret: "P.S: Kéo xuống dưới nhé, có kha khá trò nghịch nho nhỏ và vài bất ngờ vui vui chuẩn bị riêng cho em đó! 🤫✨"
};

// 6. CÁC THẺ TƯƠNG TÁC — THẺ NGƯỜI TUYẾT (02)
const SNOWMAN_CONFIG = {
  badge: "Bạn Đồng Hành Mùa Đông",
  title: "Chú Người Tuyết Quàng Khăn Đỏ",
  subtitle: "Nhiệm vụ: Tiếp thêm chút hơi ấm và niềm vui cho em suốt mùa lễ hội.",
  description: "Trời mùa đông lạnh rồi, nhớ mặc thêm áo ấm nhé! Chạm đèn lồng, nhận cốc ca cao nóng hoặc lật thẻ cào tuyết xem lời chúc bí mật nào!",
  hugMessages: [
    "Gửi em một ly ca cao nóng nhiều marshmallow cho ấm bụng nhé! ☕✨",
    "Quàng thêm chiếc khăn đỏ của chú người tuyết cho đỡ gió lạnh nào! 🧣❄️",
    "Chúc em một mùa đông thật ấm áp, luôn vui vẻ và chẳng bao giờ mệt mỏi! 🌟",
    "Tặng em 1000 điểm năng lượng tích cực cho những ngày cuối năm thật chill! ⚡🎄",
    "Chú người tuyết nhắn là chúc em lúc nào cũng cười tươi rói nha! ⛄😊"
  ],
  scratchSecretTitle: "Lời Nhắn Dưới Lớp Tuyết ❄️",
  scratchSecretMessage: "Cảm ơn em vì đã trở thành một người bạn thật đáng quý trong năm nay. Mong rằng dù bận rộn thế nào, tụi mình vẫn luôn giữ được sự vui vẻ, thoải mái và đồng hành cùng nhau qua thật nhiều mùa lễ hội nữa nhé!"
};

// 7. CÁC THẺ TƯƠNG TÁC — THẺ ẢNH POLAROID (03)
const GALLERY_CONFIG = {
  badge: "Khoảnh Khắc Đáng Nhớ",
  title: "Góc Ảnh Xinh Mùa Đông",
  subtitle: "Chạm để đổi lời khen, thả tim, thử hiệu ứng mùa đông hoặc dán sticker Giáng Sinh lên khung ảnh nhé!",
  compliments: [
    "Góc chụp này quá đỉnh, nhìn siêu chill luôn! ✨📸",
    "Năng lượng tích cực tỏa ra từ tấm ảnh này luôn nè! 🌟🎄",
    "Ánh đèn thành phố buổi tối hợp với khung ảnh này ghê! 🌆✨",
    "Nhìn khung hình này là thấy không khí lễ hội ngập tràn rồi! 🧣❄️",
    "Lưu giữ một kỷ niệm thật đẹp của năm nay nhé! 🎞️✨"
  ]
};

// 8. CÁC THẺ TƯƠNG TÁC — THẺ ÔNG GIÀ NOEL & TUẦN LỘC (04)
const SANTA_CONFIG = {
  badge: "Chuyến Xe Bắc Cực",
  title: "Ông Già Noel & Chú Tuần Lộc Mũi Đỏ",
  subtitle: "Cùng vượt qua bầu trời đầy sao để giao những điều ước tốt lành nhất.",
  santaQuotes: [
    "Ho Ho Ho! Năm nay em vất vả rồi, xứng đáng có một mùa Noel thật thảnh thơi! 🎅✨",
    "Tuần lộc mũi đỏ bảo cứ vui vẻ lạc quan như em là đi đâu cũng gặp may mắn! 🦌🌟",
    "Ho Ho Ho! Ra đường nhớ mặc áo ấm kẻo cảm lạnh nhé bạn nhỏ! 🧣❄️",
    "Túi quà của ông hôm nay chất đầy niềm vui và tiếng cười gửi tặng em đó! 🎁💫"
  ],
  wishes: [
    "Chúc em luôn có thật nhiều niềm vui nhỏ xinh mỗi ngày và những giấc ngủ thật ngon.",
    "Chúc mọi dự định, công việc và kế hoạch trong năm mới của em đều thuận lợi, rực rỡ.",
    "Chúc em đi đâu cũng gặp toàn người dễ thương, ăn món gì cũng ngon và chẳng bao giờ phải buồn lâu.",
    "Chúc em luôn khỏe mạnh, bình an và giữ mãi tinh thần lạc quan, đáng mến như bây giờ.",
    "Và chúc tình bạn dễ thương của tụi mình luôn bền chặt, có thêm thật nhiều kèo đi chơi vui hết nấc!"
  ]
};

// 9. CÁC THẺ TƯƠNG TÁC — THẺ MÓN QUÀ CUỐI (05)
const GIFT_CONFIG = {
  badge: "Điều Bất Ngờ Cuối",
  title: "Món Quà Giáng Sinh Tặng Em",
  subtitle: "Cảm ơn em vì đã mang tới thật nhiều niềm vui cho năm nay.",
  description: "Giáng Sinh này không cần điều gì quá cầu kỳ — chỉ mong em có những ngày cuối năm thật bình an, vui vẻ và tràn ngập tiếng cười!",
  dateGifts: [
    {
      emoji: "🍽️",
      title: "Kèo Đi Ăn Món Em Thích",
      detail: "Em cứ chọn quán ngon, hôm nào rảnh tụi mình lập kèo đi ăn thả ga nhé! (Hiệu lực: Không thời hạn)"
    },
    {
      emoji: "🧋",
      title: "Kèo Trà Sữa & Tám Chuyện",
      detail: "Một buổi tối thật chill, trà sữa full topping và tám đủ chuyện trên trời dưới biển."
    },
    {
      emoji: "🎁",
      title: "Món Quà Noel Bí Mật",
      detail: "Một món quà nhỏ xinh đã được chuẩn bị sẵn và chờ dịp gặp mặt gửi tận tay em đó!"
    },
    {
      emoji: "📸",
      title: "Kèo Dạo Phố & Sống Ảo Noel",
      detail: "Đi dạo phố đèn Giáng Sinh và anh sẵn sàng làm phó nháy có tâm chụp ảnh xinh cho em!"
    },
    {
      emoji: "🎬",
      title: "Kèo Xem Phim & Bắp Rang Bơ",
      detail: "Chọn một bộ phim thật hay cuối tuần để xả stress sau một năm cố gắng thật chăm chỉ!"
    }
  ]
};

// 10. CẤU HÌNH TUYẾT RƠI & HIỆU ỨNG 3D
const VISUAL_SETTINGS = {
  initialSnowDensity: "medium", // "soft" | "medium" | "blizzard"
  enable3DByDefault: true,
  enableSoundEffects: true
};
