const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { performance } = require('perf_hooks');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình luật chơi chính thức
const GAME_CONFIG = {
  TOTAL_QUESTIONS: 20,
  TIME_LIMIT_MS: 20000, // 20 giây mỗi câu
  POINTS_CORRECT: 5,    // Đúng +5 điểm
  POINTS_WRONG: 0,      // Sai hoặc bỏ qua +0 điểm
  HOST_PIN: '2026'      // Mã PIN đăng nhập màn hình Admin/MC
};

// Bộ 20 câu hỏi Bài 8: Bản vẽ kĩ thuật và các tiêu chuẩn trình bày bản vẽ kĩ thuật (Công nghệ 10 - Kết nối tri thức)
const QUESTIONS = [
  {
    id: 1,
    question: "Bản vẽ kĩ thuật được coi là gì trong lĩnh vực kĩ thuật và sản xuất?",
    options: {
      A: "Ngôn ngữ chung dùng trong kĩ thuật",
      B: "Tài liệu chỉ dùng để trang trí sản phẩm",
      C: "Bản phác thảo tự do không cần quy tắc",
      D: "Hồ sơ tài chính của doanh nghiệp"
    },
    answer: "A"
  },
  {
    id: 2,
    question: "Bản vẽ kĩ thuật trình bày các thông tin kĩ thuật của sản phẩm dưới dạng nào?",
    options: {
      A: "Chỉ dùng văn bản mô tả dài",
      B: "Các hình vẽ và kí hiệu theo các quy tắc thống nhất",
      C: "Ảnh chụp thực tế từ nhiều góc độ",
      D: "Biểu đồ thống kê số liệu"
    },
    answer: "B"
  },
  {
    id: 3,
    question: "Theo TCVN 7285:2003, có mấy khổ giấy chính dùng cho bản vẽ kĩ thuật?",
    options: {
      A: "3 khổ giấy (A0, A1, A2)",
      B: "4 khổ giấy (A1, A2, A3, A4)",
      C: "5 khổ giấy (A0, A1, A2, A3, A4)",
      D: "6 khổ giấy (A0 đến A5)"
    },
    answer: "C"
  },
  {
    id: 4,
    question: "Kích thước của khổ giấy A4 theo tiêu chuẩn Việt Nam (TCVN 7285:2003) là bao nhiêu?",
    options: {
      A: "420 × 297 mm",
      B: "297 × 210 mm",
      C: "594 × 420 mm",
      D: "210 × 148 mm"
    },
    answer: "B"
  },
  {
    id: 5,
    question: "Kích thước của khổ giấy lớn nhất A0 theo tiêu chuẩn là bao nhiêu?",
    options: {
      A: "1189 × 841 mm",
      B: "841 × 594 mm",
      C: "1000 × 800 mm",
      D: "1200 × 900 mm"
    },
    answer: "A"
  },
  {
    id: 6,
    question: "Một tờ giấy khổ A0 có thể chia ra thành bao nhiêu tờ giấy khổ A4?",
    options: {
      A: "4 tờ",
      B: "8 tờ",
      C: "16 tờ",
      D: "32 tờ"
    },
    answer: "C"
  },
  {
    id: 7,
    question: "Trên bản vẽ kĩ thuật, khung tên thường được đặt ở vị trí nào của khổ giấy?",
    options: {
      A: "Góc trên bên trái",
      B: "Góc trên bên phải",
      C: "Góc dưới bên trái",
      D: "Góc dưới bên phải"
    },
    answer: "D"
  },
  {
    id: 8,
    question: "Tỉ lệ trên bản vẽ kĩ thuật là tỉ số giữa:",
    options: {
      A: "Kích thước thật của vật thể với kích thước đo trên hình biểu diễn",
      B: "Kích thước đo được trên hình biểu diễn với kích thước tương ứng trên vật thể",
      C: "Chiều dài và chiều rộng của khổ giấy vẽ",
      D: "Chiều cao chữ viết và bề rộng nét vẽ"
    },
    answer: "B"
  },
  {
    id: 9,
    question: "Kí hiệu tỉ lệ nào sau đây là tỉ lệ thu nhỏ?",
    options: {
      A: "1 : 1",
      B: "2 : 1",
      C: "1 : 5",
      D: "10 : 1"
    },
    answer: "C"
  },
  {
    id: 10,
    question: "Khi cần vẽ một chi tiết máy có kích thước rất nhỏ (như bánh răng đồng hồ), ta nên dùng loại tỉ lệ nào?",
    options: {
      A: "Tỉ lệ thu nhỏ (ví dụ 1 : 2, 1 : 5)",
      B: "Tỉ lệ phóng to (ví dụ 2 : 1, 5 : 1)",
      C: "Chỉ được dùng tỉ lệ 1 : 1",
      D: "Không cần ghi tỉ lệ"
    },
    answer: "B"
  },
  {
    id: 11,
    question: "Trong các loại nét vẽ kĩ thuật, nét liền đậm được dùng để vẽ bộ phận nào?",
    options: {
      A: "Đường bao thấy, cạnh thấy",
      B: "Đường bao khuất, cạnh khuất",
      C: "Đường kích thước, đường gióng kích thước",
      D: "Đường tâm, đường trục đối xứng"
    },
    answer: "A"
  },
  {
    id: 12,
    question: "Đường bao khuất và cạnh khuất của vật thể được biểu diễn bằng loại nét nào?",
    options: {
      A: "Nét liền đậm",
      B: "Nét liền mảnh",
      C: "Nét đứt mảnh",
      D: "Nét gạch chấm mảnh"
    },
    answer: "C"
  },
  {
    id: 13,
    question: "Đường tâm và đường trục đối xứng trên bản vẽ kĩ thuật được vẽ bằng loại nét nào?",
    options: {
      A: "Nét liền mảnh",
      B: "Nét đứt mảnh",
      C: "Nét lượn sóng",
      D: "Nét gạch chấm mảnh"
    },
    answer: "D"
  },
  {
    id: 14,
    question: "Nét liền mảnh được sử dụng để vẽ các đường nào sau đây?",
    options: {
      A: "Đường kích thước, đường gióng kích thước, đường gạch gạch trên mặt cắt",
      B: "Đường bao thấy và khung bản vẽ",
      C: "Đường bao khuất và cạnh khuất",
      D: "Đường trục đối xứng của vật thể"
    },
    answer: "A"
  },
  {
    id: 15,
    question: "Theo TCVN 7284-2:2003, khổ chữ (h) trên bản vẽ kĩ thuật được xác định bằng yếu tố nào?",
    options: {
      A: "Chiều rộng của chữ cái in hoa tính bằng mm",
      B: "Chiều cao của chữ cái in hoa tính bằng mm",
      C: "Chiều cao của chữ cái thường tính bằng cm",
      D: "Khoảng cách giữa hai dòng chữ"
    },
    answer: "B"
  },
  {
    id: 16,
    question: "Khi dùng kiểu chữ nghiêng trên bản vẽ kĩ thuật, góc nghiêng tiêu chuẩn so với phương ngang là bao nhiêu?",
    options: {
      A: "45 độ",
      B: "60 độ",
      C: "75 độ",
      D: "80 độ"
    },
    answer: "C"
  },
  {
    id: 17,
    question: "Trên bản vẽ kĩ thuật, kích thước dài sử dụng đơn vị tiêu chuẩn nào (và không cần ghi đơn vị sau con số)?",
    options: {
      A: "Milimét (mm)",
      B: "Xentimét (cm)",
      C: "Đềximét (dm)",
      D: "Mét (m)"
    },
    answer: "A"
  },
  {
    id: 18,
    question: "Trước con số kích thước chỉ đường kính của đường tròn, người ta ghi kí hiệu nào?",
    options: {
      A: "Chữ R",
      B: "Kí hiệu Ø",
      C: "Kí hiệu □",
      D: "Chữ D"
    },
    answer: "B"
  },
  {
    id: 19,
    question: "Trước con số kích thước chỉ bán kính của cung tròn, người ta ghi kí hiệu nào?",
    options: {
      A: "Kí hiệu Ø",
      B: "Chữ S",
      C: "Chữ R",
      D: "Chữ C"
    },
    answer: "C"
  },
  {
    id: 20,
    question: "Dù bản vẽ được vẽ theo tỉ lệ phóng to (2 : 1) hay thu nhỏ (1 : 2), chữ số kích thước ghi trên bản vẽ biểu thị giá trị nào?",
    options: {
      A: "Kích thước đo trực tiếp trên tờ giấy vẽ",
      B: "Kích thước thực của vật thể",
      C: "Kích thước đã nhân với hệ số tỉ lệ",
      D: "Kích thước trung bình của vật thể"
    },
    answer: "B"
  }
];

// Quản lý trạng thái trực tiếp trên RAM
let gameState = {
  status: 'LOBBY',          // LOBBY | QUESTION | RESULT | LEADERBOARD | FINISHED
  currentIndex: -1,
  questionStartPerf: 0,     // Mốc thời gian bắt đầu câu hỏi (performance.now)
  timer: null,
  answeredCount: 0
};

let players = {};

// Tính bảng xếp hạng chuẩn (Điểm giảm dần -> Tổng thời gian đúng (ms) tăng dần -> Đồng hạng nếu bằng cả 2)
function getRankedLeaderboard() {
  const list = Object.values(players).map((p) => ({
    id: p.id,
    name: p.name,
    score: p.score,
    totalTime: p.totalTime,
    correctCount: p.correctCount
  }));

  list.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.totalTime - b.totalTime;
  });

  let currentRank = 1;
  return list.map((player, index) => {
    if (index > 0) {
      const prev = list[index - 1];
      const isTie = player.score === prev.score && player.totalTime === prev.totalTime;
      if (!isTie) currentRank = index + 1;
    }
    return { ...player, rank: currentRank };
  });
}

// Tự động chốt đáp án & chấm điểm khi hết 20.000 ms
function finishCurrentQuestion() {
  if (gameState.status !== 'QUESTION') return;

  clearTimeout(gameState.timer);
  gameState.status = 'RESULT';

  const currentQ = QUESTIONS[gameState.currentIndex];
  const correctChoice = currentQ.answer;
  const stats = { A: 0, B: 0, C: 0, D: 0 };

  Object.values(players).forEach((p) => {
    if (p.currentAnswer && stats[p.currentAnswer] !== undefined) {
      stats[p.currentAnswer] += 1;
    }

    const isCorrect = p.currentAnswer === correctChoice;
    if (isCorrect) {
      p.score += GAME_CONFIG.POINTS_CORRECT;
      p.totalTime += p.currentAnswerTime;
      p.correctCount += 1;
    }
  });

  const leaderboard = getRankedLeaderboard();
  const rankMap = {};
  leaderboard.forEach((item) => { rankMap[item.id] = item.rank; });

  // Gửi kết quả riêng cho từng điện thoại người chơi
  Object.values(players).forEach((p) => {
    if (p.socketId) {
      const isCorrect = p.currentAnswer === correctChoice;
      io.to(p.socketId).emit('player:question_result', {
        isCorrect,
        earnedPoints: isCorrect ? GAME_CONFIG.POINTS_CORRECT : GAME_CONFIG.POINTS_WRONG,
        correctChoice,
        yourChoice: p.currentAnswer,
        answerTimeMs: p.currentAnswerTime,
        totalScore: p.score,
        totalTimeMs: p.totalTime,
        rank: rankMap[p.id] || '-'
      });
    }
  });

  // Gửi tổng kết lên màn hình Admin/Máy chiếu
  io.to('ADMIN_ROOM').emit('admin:question_result', {
    questionIndex: gameState.currentIndex,
    totalQuestions: QUESTIONS.length,
    correctChoice,
    stats,
    leaderboard
  });
}

io.on('connection', (socket) => {
  // 1. Admin đăng nhập bằng mã PIN
  socket.on('admin:auth', (pin) => {
    if (pin !== GAME_CONFIG.HOST_PIN) {
      return socket.emit('admin:auth_error', 'Sai mã PIN điều khiển!');
    }
    socket.join('ADMIN_ROOM');
    socket.emit('admin:sync', {
      status: gameState.status,
      currentIndex: gameState.currentIndex,
      totalQuestions: QUESTIONS.length,
      players: Object.values(players).map((p) => p.name),
      leaderboard: getRankedLeaderboard()
    });
  });

  // 2. Người chơi tham gia / kết nối lại
  socket.on('player:join', ({ playerId, name }) => {
    if (!playerId || !name || !name.trim()) return;
    const cleanName = name.trim().slice(0, 30);

    if (players[playerId]) {
      players[playerId].socketId = socket.id;
      players[playerId].name = cleanName;
    } else {
      players[playerId] = {
        id: playerId,
        socketId: socket.id,
        name: cleanName,
        score: 0,
        totalTime: 0,
        correctCount: 0,
        currentAnswer: null,
        currentAnswerTime: null
      };
    }

    socket.data.playerId = playerId;
    socket.emit('player:joined', {
      player: players[playerId],
      gameStatus: gameState.status
    });

    io.to('ADMIN_ROOM').emit('admin:lobby_update', {
      totalPlayers: Object.keys(players).length,
      players: Object.values(players).map((p) => p.name)
    });
  });

  // 3. Admin bấm Bắt đầu / Chuyển câu tiếp theo
  socket.on('admin:next_question', () => {
    if (gameState.currentIndex + 1 >= QUESTIONS.length) {
      gameState.status = 'FINISHED';
      const finalBoard = getRankedLeaderboard();
      io.emit('game:finished', { leaderboard: finalBoard });
      return;
    }

    gameState.currentIndex += 1;
    gameState.status = 'QUESTION';
    gameState.answeredCount = 0;

    Object.values(players).forEach((p) => {
      p.currentAnswer = null;
      p.currentAnswerTime = null;
    });

    const q = QUESTIONS[gameState.currentIndex];
    const payload = {
      index: gameState.currentIndex + 1,
      total: QUESTIONS.length,
      question: q.question,
      options: q.options,
      timeLimitMs: GAME_CONFIG.TIME_LIMIT_MS
    };

    gameState.questionStartPerf = performance.now();
    io.emit('game:question', payload);

    clearTimeout(gameState.timer);
    gameState.timer = setTimeout(() => {
      finishCurrentQuestion();
    }, GAME_CONFIG.TIME_LIMIT_MS);
  });

  // 4. Người chơi gửi đáp án (ghi nhận thời gian chính xác theo mili-giây)
  socket.on('player:answer', ({ choice }) => {
    const playerId = socket.data.playerId;
    const player = players[playerId];
    if (gameState.status !== 'QUESTION' || !player || player.currentAnswer !== null) return;
    if (!['A', 'B', 'C', 'D'].includes(choice)) return;

    const elapsedMs = Math.round(performance.now() - gameState.questionStartPerf);
    if (elapsedMs > GAME_CONFIG.TIME_LIMIT_MS) return;

    player.currentAnswer = choice;
    player.currentAnswerTime = Math.max(1, elapsedMs);
    gameState.answeredCount += 1;

    socket.emit('player:answer_locked', {
      choice,
      elapsedMs: player.currentAnswerTime
    });

    io.to('ADMIN_ROOM').emit('admin:answer_count', {
      answeredCount: gameState.answeredCount,
      totalPlayers: Object.keys(players).length
    });
  });

  // 5. Admin hiển thị Bảng xếp hạng
  socket.on('admin:show_leaderboard', () => {
    gameState.status = 'LEADERBOARD';
    io.emit('game:leaderboard', { leaderboard: getRankedLeaderboard() });
  });

  // 6. Admin reset toàn bộ cuộc thi
  socket.on('admin:reset_game', () => {
    clearTimeout(gameState.timer);
    gameState = {
      status: 'LOBBY',
      currentIndex: -1,
      questionStartPerf: 0,
      timer: null,
      answeredCount: 0
    };
    players = {};
    io.emit('game:reset');
    io.to('ADMIN_ROOM').emit('admin:lobby_update', { totalPlayers: 0, players: [] });
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server đang chạy tại cổng ${PORT}`);
});
