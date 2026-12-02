/* =========================================================================
   config.js  ·  "Your Name in Lights"  ·  Birthday-Website V3
   -------------------------------------------------------------------------
   EVERYTHING you can change lives in this one file: her name, your photos,
   the song, your message and every word on the screen. You never need to
   touch any other file.

   How to edit safely (no coding needed):
   1. Change only the words between the quote marks "like this".
      Apostrophes are fine inside them:  "I'm here"  works.
   2. Keep the commas at the ends of lines exactly where they are.
   3. Your message (part 7) sits between two backticks  `  ...  `
      Type it line by line. Leave ONE empty line to start a new card.
      Never type a backtick inside it.
   4. Save, then open  index.html?preview  in your browser. It skips the
      countdown and lists "rehearsal notes" if anything needs fixing.
   5. Lines that start with // are notes for you. The page ignores them.
   ========================================================================= */
window.BDAY_CONFIG = {
  name: "Trịnh Bảo Ngọc",
  nickname: "Em yêu",
  lights: "BAO NGOC",
  portrait: "assets/images/photo1.jpg",

  from: "Quốc Phú",
  replyLink: "",

  birthdayDate: "2026-12-03",
  locale: "vi-VN",
  clock: "24h",

  age: 19,
  candles: 5,

  photos: [
    { src: "assets/images/photo1.jpg", caption: "Cô gái anh yêu ❤️" },
    { src: "assets/images/photo2.jpg", caption: "Nụ cười anh thương" },
    { src: "assets/images/photo3.jpg", caption: "Em là điều tuyệt vời trong cuộc đời anh" },
    { src: "assets/images/photo4.jpg", caption: "Bảo Ngọc của anh thật đáng yêu" },
    { src: "assets/images/photo5.jpg", caption: "Thương em nhiều hơn mỗi ngày" },
    { src: "assets/images/photo6.jpg", caption: "Bình yên của anh là khi có em" },
    { src: "assets/images/photo7.jpg", caption: "Mong em luôn cười thật nhiều" },
    { src: "assets/images/photo8.jpg", caption: "Cảm ơn em đã đến bên anh" },
    { src: "assets/images/photo9.jpg", caption: "Cùng nhau tạo thêm thật nhiều kỷ niệm nhé" },
    { src: "assets/images/photo10.jpg", caption: "Mong tuổi 19 của em thật rực rỡ" },
    { src: "assets/images/photo11.jpg", caption: "Chúc cô gái của anh luôn hạnh phúc" },
    { src: "assets/images/photo12.jpg", caption: "Quốc Phú yêu Bảo Ngọc ❤️" }
  ],

  music: {
    src: "assets/audio/hbd.mp3",
    volume: 0.9,
    nameAt: 50.36,
    beat: 0.673,
    songLength: 77.45
  },

  message: `
Gửi Trịnh Bảo Ngọc,
người con gái anh yêu nhấtttttttttttttttttttttttttt!

Ngày 3 tháng 12 năm 2007,
một cô bé đáng yêu lúc mới sinh ra
chỉ có 1 tay trái và 1 tay phải
đã đến với thế giới này.

hôm nay, 3/12/2026,
Em Ngọc đã bước sang tuổi 19.
Chúc mừng sinh nhật emmmmm! ❤️

Anh đã chuẩn bị món quà nhỏ này
để gửi đến em những lời yêu thương
mà đôi khi anh chưa biết cách nói hết.

Cảm ơn em vì đã xuất hiện
trong cuộc đời anh.
Cảm ơn em vì đã cho anh
cơ hội được yêu thương em:D.

Tuổi 19, anh chúc em
luôn luôn xinh đẹp, khỏe mạnh,
và sống với một trái tim lương thiện, ấm áp.

Mong những ước mơ của em
sẽ từng bước trở thành hiện thực.
Mong em luôn tự tin
và được sống theo điều mình yêu thích.

Nếu có những ngày em thấy mệt,
đừng quên rằng em có thể tựa vào anh.
Anh mong mình sẽ luôn biết cách
lắng nghe, thấu hiểu và yêu thương em.

Anh không mong mọi ngày đều hoàn hảo.
Anh mong chúng ta có thể
cùng nhau vượt qua những ngày khó khăn
và luôn trân trọng lẫn nhau.

Hãy cứ cười thật nhiều nhé,
vì anh rất thích nụ cười răng thỏ của em.
Mong tuổi mới mang đến cho em
thật nhiều điều dịu dàng và tốt đẹp.

Bây giờ, hãy nhắm mắt
và gửi một điều ước cho tuổi 19.
Anh mong điều ước ấy sẽ thành sự thật.

Chúc mừng sinh nhật, Bảo Ngọc!
Chúc EM IU của anh một tuổi 19 rực rỡ.
I LOVE YOU SO MUCHHHHHH! ❤️

Yêu em NGỌCCCCCCCCCCCCCCCC,
`,

  googleAnalyticsId: "",

  ui: {
    meta: {
      title: "Chúc mừng sinh nhật, {name} ❤️"
    },

    chrome: {
      slate: "Phần {n} / {total}",
      soundHint: "(Em hãy bật âm thanh nhé)",
      pauseMusic: "Tạm dừng nhạc",
      playMusic: "Phát nhạc"
    },

    countdown: {
      slug: "CĂN PHÒNG BÍ MẬT — ĐẾM NGƯỢC",
      lead: "Chờ một chút nhé, {nickname}.",
      line: "Món quà sẽ được mở vào đúng 0 giờ ngày sinh nhật em.",
      oneDay: "{n} NGÀY",
      manyDays: "{n} NGÀY",
      hint: "(Hãy giữ trang này mở nhé. Món quà sẽ tự xuất hiện.)",
      timerLabel: "Thời gian còn lại đến sinh nhật"
    },

    dark: {
      slug: "CĂN PHÒNG BÍ MẬT — {time}",
      leadOfficial: "Chính thức đến sinh nhật em rồi, {name}!",
      leadToday: "Hôm nay là sinh nhật em, {name}!",
      leadDefault: "Chúc mừng sinh nhật, {name}!",
      line: "Mọi ánh đèn trong căn phòng này đều dành cho em.",
      cordLabel: "Kéo dây để bật đèn",
      cordAria: "Kéo dây để thắp sáng căn phòng",
      cordHint: "(Em cũng có thể chạm vào dây.)",
      lightsUp: "(Tất cả đều dành riêng cho em.)",
      midnight: "(Em đã đến vào đúng khoảnh khắc đặc biệt.)",
      playRecord: "Bật đĩa nhạc"
    },

    record: {
      playing: "(Bài hát hôm nay dành riêng cho em.)",
      blocked: "(Không nghe thấy nhạc? Hãy nhấn Phát nhạc ở phía trên.)",
      missing: "(Nhạc chưa phát được, nhưng món quà vẫn tiếp tục nhé.)",
      projectorOn: "Bật máy chiếu"
    },

    projector: {
      starring: "NHÂN VẬT CHÍNH",
      portraitAlt: "{name}",
      next: "Ảnh tiếp theo",
      back: "Quay lại",
      skip: "Đến bánh sinh nhật",
      counter: "Ảnh {n} / {total}",
      photoAlt: "Ảnh {n} trên {total}",
      captionHint: "(Thêm chú thích trong config.js)",
      bringCake: "Mang bánh sinh nhật ra"
    },

    cake: {
      enter: "(Thắp nến rồi hãy ước một điều nhé!)",
      strike: "Quẹt diêm",
      strikeHint: "(Chạm hoặc kéo que diêm trên hộp.)",
      light: "Thắp nến",
      lightHint: "(Đưa ngọn lửa đến từng cây nến hoặc nhấn Thắp nến.)",
      counter: "Đã thắp {n} / {total} ngọn nến",
      candleAria: "Thắp ngọn nến {n} trên {total}",
      wish: "Nhắm mắt và ước một điều nhé, em yêu.",
      hold: "Nhấn giữ để thổi nến",
      holdLonger: "Giữ thêm một chút nữa nhé.",
      useMic: "Hoặc thổi vào micro",
      micNote: "(Không ghi âm.)",
      listening: "Em thổi nến đi nào!",
      micFailed: "Chưa nghe thấy tiếng thổi. Em hãy nhấn giữ nút nhé."
    },

    peak: {
      title: "Chúc mừng sinh nhật,",
      wishMade: "(Điều ước lúc {time}. Hãy giữ bí mật nhé.)",
      openCard: "Mở thiệp của anh",
      encore: "Thắp sáng tên em lần nữa",
      sr: "Chúc mừng sinh nhật, {name}. Tên em đang tỏa sáng.",
      srCustom: "Chúc mừng sinh nhật, {name}. Bảng đèn hiện {lights}."
    },

    card: {
      next: "Đọc tiếp",
      back: "Quay lại",
      counter: "{n} / {total}",
      cardLabel: "Thiệp {n} trên {total}",
      lightsOff: "Tắt đèn",
      readAll: "Đọc toàn bộ lời chúc"
    },

    letter: {
      heading: "Gửi {nickname} ❤️",
      stamp: "({date} · {time})",
      signoff: "— Yêu em, {from}",
      save: "Lưu thư thành ảnh",
      saved: "(Đã lưu. Hãy kiểm tra thư mục tải xuống.)",
      savedIos: "(Nhấn giữ hình ảnh để lưu.)",
      close: "Đóng",
      fileName: "Thu-sinh-nhat-{name}"
    },

    curtain: {
      direction: "(Món quà đã kết thúc, nhưng vẫn còn một ánh đèn dành cho em.)",
      title: "Chúc mừng sinh nhật, {name}. Anh yêu em! ❤️",
      playbill: "Khoảnh khắc đặc biệt · {date} · {time}",
      credit: "Món quà được chuẩn bị bằng tình yêu của {from}.",
      replay: "Xem lại từ đầu",
      relight: "Hoặc thắp nến một lần nữa",
      reply: "Nhắn tin cho {from}",
      replyNoName: "Gửi lời nhắn"
    },

    rehearsal: {
      heading: "GHI CHÚ CHẠY THỬ",
      start: "(Chạm vào màn hình để bắt đầu.)",
      roll: "(Chạy thử: {scene}. Chạm để tiếp tục.)",
      photoFailed: "Không tải được {file}, ảnh này sẽ bị bỏ qua.",
      tooManyPhotos: "Chỉ hiển thị 12 ảnh đầu tiên.",
      portraitFailed: "Không tải được {file}. Chỉ hiển thị tên.",
      musicFailed: "Không tải được {file}. Trang sẽ chạy không có nhạc.",
      songSync: "Bài hát không dài {seconds} giây nên sẽ được phát lại từ đầu.",
      signTrimmed: "Bảng đèn chỉ chứa 20 ký tự nên hiển thị {lights}.",
      signEmoji: "Bảng đèn không hỗ trợ emoji nên hiển thị {lights}.",
      signSmall: "Bảng đèn hơi nhỏ trên điện thoại. Hãy sử dụng tên ngắn hơn.",
      dateInvalid: "Ngày {value} không đúng định dạng YYYY-MM-DD.",
      cardSplit: "Thiệp có hơn 5 dòng nên đã được chia nhỏ.",
      replyRefused: "Liên kết nhắn tin phải bắt đầu bằng https://.",
      missingText: "Thiếu nội dung trong config.js: {key}.",
      unknownWord: "{key} chứa biến không xác định {word}. Hãy kiểm tra lại."
    }
  }
};
