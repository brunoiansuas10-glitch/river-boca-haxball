const http = require("http");

http.createServer((req, res) => {
  res.writeHead(200);
  res.end("River-Boca HaxBall está funcionando");
}).listen(process.env.PORT || 10000, "0.0.0.0");

const { Room } = require("node-haxball")();

const token = process.env.HAXBALL_TOKEN;

if (!token) throw new Error("Falta HAXBALL_TOKEN");

Room.create({
  name: "🔴⚪ RIVER - BOCA 🔵🟡 NICK/ACTUAL X7 | HAXBALL ELITE",
  password: null,
  showInRoomList: true,
  maxPlayerCount: 22,
  noPlayer: true,
  token
}, {
  storage: { player_name: "HAXBALL ELITE" },
  onOpen: (room) => {
    console.log("¡Sala creada!");
    room.onAfterRoomLink = (link) => {
      console.log("LINK DEL SERVIDOR:", link);
    };
  }
});
