/**
 * ============================================================================
 *  CẤU HÌNH THIỆP GIÁNG SINH — CHỈ CẦN CHỈNH CÁC BIẾN CONST DƯỚI ĐÂY
 * ============================================================================
 *  Mẹo nhỏ:
 *  - Đặt file ảnh người yêu vào thư mục ./assets/ rồi đổi tên trong GIRLFRIEND_PHOTOS
 *    hoặc dán trực tiếp link ảnh online (https://...).
 *  - Đặt file nhạc MP3 vào thư mục ./assets/ rồi điền vào MUSIC_URL
 *    hoặc dán link MP3 online. Nếu để trống "", trang sẽ tự động phát hộp nhạc
 *    Giáng Sinh êm dịu tích hợp sẵn!
 * ============================================================================
 */

// 1. LINK NHẠC NỀN (Không hardcode — chỉ cần đổi 2 biến const này)
const MUSIC_URL = "./music-background.mp3";
const MUSIC_TITLE = "Giai Điệu Giáng Sinh Dành Cho Em";

// 2. ẢNH EM NGƯỜI YÊU (Thay bằng đường dẫn file nội bộ hoặc link ảnh của bạn)
//    - Ảnh đầu tiên [0] cũng tự động được kẹp ghim trên lá thư trang 1 & hộp quà cuối!
//    - Có thể thêm bao nhiêu ảnh tùy thích vào danh sách dưới đây.
const GIRLFRIEND_PHOTOS = [
  {
    src: "./assets/em-yeu.jpg",
    caption: "Khoảnh khắc đẹp nhất mùa đông của anh ✨",
    date: "24 • 12 • 2026",
    note: "Giữa cả bầu trời lấp lánh ánh đèn, trong mắt anh vẫn chỉ có mình em là rạng rỡ nhất."
  }
  // Muốn thêm ảnh nữa chỉ cần bỏ comment đoạn dưới và đổi tên file:
  // ,{
  //   src: "./assets/em-yeu-2.jpg",
  //   caption: "Cùng nhau đón thêm thật nhiều mùa Noel nữa nhé 🎄",
  //   date: "Mùa Đông Của Hai Đứa",
  //   note: "Ông già Noel hỏi anh muốn quà gì — anh chỉ cần em luôn vui vẻ bên anh thôi."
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
const TOP_BADGE_TEXT = "Tặng gửi em";
const FOOTER_SIGNATURE = "Gửi thương • Anh • Giáng Sinh 2026";

// 5. NỘI DUNG BỨC THƯ Ở TRANG 01 (HIỆN RA KHI ẤN CON DẤU SÁP MỞ THƯ)
const LETTER_CONTENT = {
  envelopeTo: "Anh ❤️ Em",
  envelopeSubtitle: "Giáng Sinh An Lành & Hạnh Phúc",
  stampLocation: "BẮC CỰC • 24.12",
  sealHint: "Chạm con dấu để mở thư",
  greeting: "Gửi công chúa nhỏ của anh,",
  paragraphs: [
    "Lại một mùa Giáng Sinh nữa gõ cửa rồi. Ngoài kia gió đông có thể hơi se lạnh, nhưng trong lòng anh lúc nào cũng ấm áp vì có em ở bên.",
    "Cảm ơn em vì luôn dịu dàng, đáng yêu và biến những ngày bình thường nhất trở thành kỷ niệm lấp lánh nhất của anh.",
    "Chúc em một mùa lễ hội bình an, ngủ thật ngon, cười thật nhiều và luôn được anh ôm vào lòng mỗi khi trời trở gió nhé!"
  ],
  closing: "Thương em rất nhiều,",
  psSecret: "P.S: Kéo xuống dưới nhé, anh giấu cả một trời điều bất ngờ và nhiều nút nghịch hay ho dành riêng cho em đấy! 🤫✨"
};

// 6. CÁC THẺ TƯƠNG TÁC — THẺ NGƯỜI TUYẾT (02)
const SNOWMAN_CONFIG = {
  badge: "Bạn Đồng Hành Mùa Đông",
  title: "Chú Người Tuyết Quàng Khăn Đỏ",
  subtitle: "Nhiệm vụ: Giữ ấm cho bàn tay nhỏ của em suốt mùa lễ hội.",
  description: "Mỗi bông tuyết rơi xuống là một lần anh nhớ đến em. Chạm đèn lồng, nhận cái ôm hoặc lật thẻ cào tuyết xem bí mật nhé!",
  hugMessages: [
    "Đã gửi một cái ôm siết chặt thật ấm áp cho em! 🧣❤️",
    "Ôm thêm cái nữa cho tan hết gió lạnh ngoài kia nào! ❄️🔥",
    "Bàn tay nhỏ của em để anh ủ ấm suốt mùa đông nhé! 🧤✨",
    "Cái ôm này có kèm 1000% đường ngọt ngào của anh đó! 🍯💕",
    "Người tuyết cũng phải tan chảy vì độ dễ thương của em rồi! ⛄💖"
  ],
  scratchSecretTitle: "Bí Mật Dưới Lớp Tuyết ❄️",
  scratchSecretMessage: "Dù mùa đông năm nay hay bao nhiêu mùa đông nữa, lời hứa của anh vẫn không đổi: Luôn ở bên lắng nghe, chiều chuộng và làm em cười mỗi ngày. Yêu em nhiều lắm!"
};

// 7. CÁC THẺ TƯƠNG TÁC — THẺ ẢNH POLAROID EM NGƯỜI YÊU (03)
const GALLERY_CONFIG = {
  badge: "Khoảnh Khắc Rạng Rỡ",
  title: "Góc Ảnh Của Riêng Em",
  subtitle: "Chạm để lật ảnh, thả tim, đổi hiệu ứng mùa đông hoặc dán sticker xinh lên khung ảnh nhé!",
  compliments: [
    "Xinh xắn nhất đêm Giáng Sinh rồi đó! ✨❤️",
    "Trái tim anh lại đập loạn nhịp khi ngắm tấm này! 💓🎄",
    "Ánh đèn Noel cũng không lung linh bằng ánh mắt em đâu! 🌟",
    "Cô gái tuyệt vời nhất mùa đông của anh đây rồi! 🧣💕",
    "Lưu giữ khoảnh khắc này mãi mãi nhé em yêu! 📸✨"
  ]
};

// 8. CÁC THẺ TƯƠNG TÁC — THẺ ÔNG GIÀ NOEL & TUẦN LỘC (04)
const SANTA_CONFIG = {
  badge: "Chuyến Xe Bắc Cực",
  title: "Ông Già Noel & Chú Tuần Lộc Mũi Đỏ",
  subtitle: "Cùng vượt qua bầu trời đầy sao để giao điều ước của anh.",
  santaQuotes: [
    "Ho Ho Ho! Năm nay em ngoan lắm, xứng đáng nhận trọn trái tim của anh! 🎅❤️",
    "Tuần lộc mũi đỏ bảo đường đến trái tim em là con đường đẹp nhất! 🦌✨",
    "Ho Ho Ho! Nhớ mặc áo ấm kẻo lạnh nhé cô gái bé nhỏ! 🧣❄️",
    "Túi quà của ông nặng nhất là vì chở đầy yêu thương anh gửi cho em đấy! 🎁💫"
  ],
  wishes: [
    "Chúc em luôn có thật nhiều niềm vui nhỏ xinh mỗi ngày và những giấc ngủ thật ngon.",
    "Chúc mọi dự định của em trong năm mới đều rực rỡ, suôn sẻ và dịu dàng như chính em vậy.",
    "Chúc em đi đâu cũng gặp toàn điều tốt lành, ăn món gì cũng thấy ngon và chẳng bao giờ phải buồn lâu.",
    "Chúc nụ cười rạng rỡ trên môi em mãi luôn tỏa sáng — vì đó là điều đẹp nhất trong mắt anh.",
    "Và điều ước cuối cùng: Chúc hai đứa mình luôn nắm tay thật chặt đi qua thật nhiều mùa Giáng Sinh nữa!"
  ]
};

// 9. CÁC THẺ TƯƠNG TÁC — THẺ MÓN QUÀ CUỐI (05)
const GIFT_CONFIG = {
  badge: "Điều Bất Ngờ Cuối",
  title: "Món Quà Dành Riêng Cho Em",
  subtitle: "Cảm ơn em vì đã làm Giáng Sinh của anh trở nên thật đặc biệt.",
  description: "Giáng Sinh này không cần điều gì quá lớn lao, chỉ cần tụi mình vẫn nắm tay nhau đi qua thêm nhiều mùa đông nữa.",
  dateGifts: [
    {
      emoji: "🍽️",
      title: "Phiếu Đi Ăn Món Em Thích",
      detail: "Em chỉ cần chọn quán, việc còn lại cứ để anh lo từ A đến Z! (Hiệu lực: Không thời hạn)"
    },
    {
      emoji: "🎬",
      title: "Buổi Hẹn Xem Phim & Trà Sữa",
      detail: "Một buổi tối thật chill bên nhau, bắp rang bơ đầy tay và nắm tay thật ấm."
    },
    {
      emoji: "🎁",
      title: "Hộp Quà Bí Mật Ngoài Đời Thật",
      detail: "Một món quà nhỏ xinh anh đã gói sẵn và đang chờ tận tay trao cho em đó!"
    },
    {
      emoji: "📸",
      title: "Chuyến Đi Dạo & Chụp Ảnh Noel",
      detail: "Anh làm nhiếp ảnh gia riêng, chụp đủ 1001 tấm ảnh xinh lung linh cho em!"
    },
    {
      emoji: "💆‍♀️",
      title: "Đặc Quyền Được Chiều 100%",
      detail: "Một ngày trọn vẹn em là công chúa: muốn đi đâu, ăn gì, đòi ôm bao nhiêu cái cũng duyệt ngay!"
    }
  ]
};

// 10. CẤU HÌNH TUYẾT RƠI & HIỆU ỨNG 3D
const VISUAL_SETTINGS = {
  initialSnowDensity: "medium", // "soft" | "medium" | "blizzard"
  enable3DByDefault: true,
  enableSoundEffects: true
};
