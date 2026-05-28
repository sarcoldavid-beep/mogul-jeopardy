const { createServer } = require("http");
const next = require("next");
const { Server } = require("socket.io");
require("esbuild-register/dist/node").register();
const { GAME_ROUNDS, GAME_QUESTIONS } = require("./data/gameData.ts");

const FINAL_PROMPT = "Final Round: Name a legendary esports moment.";

function createDefaultRounds() {
  return GAME_ROUNDS.map((roundDef) => ({
    index: roundDef.round,
    title: `Round ${roundDef.round}`,
    board: roundDef.categories.map((category) =>
      [100, 200, 300, 400, 500].map((value) => {
        const question = GAME_QUESTIONS.find(
          (item) => item.round === roundDef.round && item.category === category && item.value === value,
        );
        if (!question) {
          return {
            id: `${roundDef.round}-${category}-${value}`.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
            category,
            value,
            type: "text",
            prompt: `Missing question for ${category} ${value}`,
            answer: "TBD",
            used: false,
          };
        }
        return {
          id: question.id,
          category,
          value,
          type: question.type,
          prompt: question.prompt,
          image: question.image,
          answer: question.answer,
          used: false,
        };
      }),
    ),
  }));
}

const dev = process.env.NODE_ENV !== "production";
const hostname = "0.0.0.0";
const port = Number(process.env.PORT || 3000);
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

const rooms = new Map();

function code() {
  return Math.random().toString(36).slice(2, 6).toUpperCase();
}

function toPublicState(room) {
  return {
    roomCode: room.roomCode,
    phase: room.phase,
    players: room.players,
    rounds: room.rounds,
    currentRoundIndex: room.currentRoundIndex,
    activeQuestion: room.activeQuestion,
    buzzOpen: room.buzzOpen,
    buzzWinnerId: room.buzzWinnerId,
    questionTimerMs: room.questionTimerMs,
    timerEndsAt: room.timerEndsAt,
    finalPrompt: room.finalPrompt,
    hostConnected: room.hostConnected,
    adminConnected: room.adminConnected,
    eventLog: room.eventLog.slice(-8),
  };
}

function pushEvent(room, event) {
  room.eventLog.push(`${new Date().toLocaleTimeString()} ${event}`);
}

function emitState(io, roomCode) {
  const room = rooms.get(roomCode);
  if (!room) return;
  io.to(roomCode).emit("state:update", toPublicState(room));
}

function saveSnapshot(room) {
  const snapshot = JSON.parse(
    JSON.stringify({
      phase: room.phase,
      players: room.players,
      rounds: room.rounds,
      currentRoundIndex: room.currentRoundIndex,
      activeQuestion: room.activeQuestion,
      buzzOpen: room.buzzOpen,
      buzzWinnerId: room.buzzWinnerId,
      timerEndsAt: room.timerEndsAt,
      finalWagers: room.finalWagers,
      finalAnswers: room.finalAnswers,
      eventLog: room.eventLog,
    }),
  );
  room.undoStack.push(snapshot);
  if (room.undoStack.length > 20) room.undoStack.shift();
}

function restoreSnapshot(room) {
  const previous = room.undoStack.pop();
  if (!previous) return false;
  Object.assign(room, previous);
  return true;
}

function getRoomOrEmitError(socket, roomCode) {
  const room = rooms.get(roomCode);
  if (!room) {
    socket.emit("error:message", "Room not found.");
    return null;
  }
  return room;
}

app.prepare().then(() => {
  const httpServer = createServer(handler);
  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    socket.on("room:create", () => {
      let roomCode = code();
      while (rooms.has(roomCode)) roomCode = code();
      const room = {
        roomCode,
        phase: "lobby",
        players: [],
        rounds: createDefaultRounds(),
        currentRoundIndex: 1,
        activeQuestion: null,
        buzzOpen: false,
        buzzWinnerId: null,
        questionTimerMs: 12000,
        timerEndsAt: null,
        finalPrompt: FINAL_PROMPT,
        finalWagers: {},
        finalAnswers: {},
        undoStack: [],
        hostConnected: false,
        adminConnected: true,
        eventLog: ["Room created"],
      };
      rooms.set(roomCode, room);
      socket.data.role = "admin";
      socket.data.roomCode = roomCode;
      socket.join(roomCode);
      socket.emit("room:created", { roomCode, state: toPublicState(room) });
      emitState(io, roomCode);
    });

    socket.on("room:join", ({ roomCode, role, name }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      socket.join(roomCode);
      socket.data.roomCode = roomCode;
      socket.data.role = role;

      if (role === "host") {
        room.hostConnected = true;
        pushEvent(room, "Host connected");
        socket.emit("room:joined", { state: toPublicState(room) });
        emitState(io, roomCode);
        return;
      }
      if (role === "admin") {
        room.adminConnected = true;
        pushEvent(room, "Admin connected");
        socket.emit("room:joined", { state: toPublicState(room) });
        emitState(io, roomCode);
        return;
      }

      if (!name?.trim()) {
        socket.emit("error:message", "Name is required.");
        return;
      }
      const player = {
        id: socket.id,
        name: name.trim().slice(0, 18),
        score: 0,
        ready: false,
        connected: true,
      };
      room.players.push(player);
      pushEvent(room, `${player.name} joined`);
      socket.emit("room:joined", { playerId: player.id, state: toPublicState(room) });
      emitState(io, roomCode);
    });

    socket.on("player:ready", ({ roomCode, ready }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;
      player.ready = Boolean(ready);
      emitState(io, roomCode);
    });

    socket.on("admin:start_game", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      saveSnapshot(room);
      room.phase = "board";
      room.currentRoundIndex = 1;
      pushEvent(room, "Game started");
      emitState(io, roomCode);
    });

    socket.on("admin:open_question", ({ roomCode, categoryIndex, rowIndex }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      const round = room.rounds[room.currentRoundIndex - 1];
      const cell = round?.board?.[categoryIndex]?.[rowIndex];
      if (!cell || cell.used) return;
      saveSnapshot(room);
      room.activeQuestion = {
        questionId: cell.id,
        category: cell.category,
        value: cell.value,
        type: cell.type,
        prompt: cell.prompt,
        image: cell.image,
        answer: cell.answer,
        roundIndex: room.currentRoundIndex,
        answerRevealed: false,
      };
      room.phase = "question";
      room.buzzOpen = true;
      room.buzzWinnerId = null;
      room.timerEndsAt = Date.now() + room.questionTimerMs;
      pushEvent(room, `Question opened ${cell.category} ${cell.value}`);
      emitState(io, roomCode);
    });

    socket.on("player:buzz", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || room.phase !== "question" || !room.buzzOpen) return;
      if (room.buzzWinnerId) return;
      const player = room.players.find((p) => p.id === socket.id);
      if (!player) return;
      room.buzzWinnerId = player.id;
      room.buzzOpen = false;
      pushEvent(room, `${player.name} buzzed first`);
      io.to(roomCode).emit("sfx:buzz");
      emitState(io, roomCode);
    });

    socket.on("admin:reset_buzzers", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || room.phase !== "question") return;
      saveSnapshot(room);
      room.buzzWinnerId = null;
      room.buzzOpen = true;
      pushEvent(room, "Buzzers reset");
      emitState(io, roomCode);
    });

    socket.on("admin:set_timer", ({ roomCode, running }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || room.phase !== "question") return;
      room.timerEndsAt = running ? Date.now() + room.questionTimerMs : null;
      emitState(io, roomCode);
    });

    socket.on("admin:reveal_answer", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || !room.activeQuestion) return;
      room.activeQuestion.answerRevealed = true;
      pushEvent(room, "Answer revealed");
      emitState(io, roomCode);
    });

    socket.on("admin:judge", ({ roomCode, playerId, correct }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || !room.activeQuestion) return;
      const player = room.players.find((p) => p.id === playerId);
      if (!player) return;
      saveSnapshot(room);
      const delta = correct ? room.activeQuestion.value : -room.activeQuestion.value;
      player.score += delta;
      pushEvent(room, `${player.name} ${correct ? "correct" : "incorrect"} (${delta > 0 ? "+" : ""}${delta})`);
      emitState(io, roomCode);
    });

    socket.on("admin:score_adjust", ({ roomCode, playerId, delta }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      const player = room.players.find((p) => p.id === playerId);
      if (!player) return;
      saveSnapshot(room);
      player.score += Number(delta || 0);
      pushEvent(room, `${player.name} adjusted ${delta > 0 ? "+" : ""}${delta}`);
      emitState(io, roomCode);
    });

    socket.on("admin:close_question", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || !room.activeQuestion) return;
      saveSnapshot(room);
      const round = room.rounds[room.activeQuestion.roundIndex - 1];
      round.board.forEach((col) =>
        col.forEach((cell) => {
          if (cell.id === room.activeQuestion.questionId) cell.used = true;
        }),
      );
      room.phase = "board";
      room.buzzOpen = false;
      room.buzzWinnerId = null;
      room.timerEndsAt = null;
      room.activeQuestion = null;
      emitState(io, roomCode);
    });

    socket.on("admin:skip_question", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || !room.activeQuestion) return;
      saveSnapshot(room);
      const round = room.rounds[room.activeQuestion.roundIndex - 1];
      round.board.forEach((col) =>
        col.forEach((cell) => {
          if (cell.id === room.activeQuestion.questionId) cell.used = true;
        }),
      );
      room.phase = "board";
      room.buzzOpen = false;
      room.buzzWinnerId = null;
      room.timerEndsAt = null;
      room.activeQuestion = null;
      pushEvent(room, "Question skipped");
      emitState(io, roomCode);
    });

    socket.on("admin:next_round", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      saveSnapshot(room);
      room.currentRoundIndex = room.currentRoundIndex === 1 ? 2 : 2;
      room.phase = "board";
      room.activeQuestion = null;
      pushEvent(room, "Round 2 started");
      emitState(io, roomCode);
    });

    socket.on("admin:start_final", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      saveSnapshot(room);
      room.phase = "final_wager";
      room.finalWagers = {};
      room.finalAnswers = {};
      pushEvent(room, "Final round started");
      emitState(io, roomCode);
    });

    socket.on("player:final_wager", ({ roomCode, amount }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || room.phase !== "final_wager") return;
      room.finalWagers[socket.id] = Number(amount || 0);
      emitState(io, roomCode);
    });

    socket.on("admin:open_final_answer", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      saveSnapshot(room);
      room.phase = "final_answer";
      emitState(io, roomCode);
    });

    socket.on("player:final_answer", ({ roomCode, answer }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room || room.phase !== "final_answer") return;
      room.finalAnswers[socket.id] = String(answer || "");
      emitState(io, roomCode);
    });

    socket.on("admin:end_game", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      saveSnapshot(room);
      room.phase = "ended";
      emitState(io, roomCode);
    });

    socket.on("admin:undo", ({ roomCode }) => {
      const room = getRoomOrEmitError(socket, roomCode);
      if (!room) return;
      const restored = restoreSnapshot(room);
      if (restored) {
        pushEvent(room, "Undo applied");
        emitState(io, roomCode);
      }
    });

    socket.on("disconnect", () => {
      const roomCode = socket.data.roomCode;
      if (!roomCode || !rooms.has(roomCode)) return;
      const room = rooms.get(roomCode);
      if (socket.data.role === "host") room.hostConnected = false;
      if (socket.data.role === "admin") room.adminConnected = false;
      const player = room.players.find((p) => p.id === socket.id);
      if (player) {
        player.connected = false;
        pushEvent(room, `${player.name} disconnected`);
      }
      emitState(io, roomCode);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
