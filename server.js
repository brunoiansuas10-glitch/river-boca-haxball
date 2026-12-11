const { Room } = require("node-haxball")();

const token = process.env.HAXBALL_TOKEN;

if (!token) {
  throw new Error("Falta configurar HAXBALL_TOKEN en Render");
}

Room.create({
  name: "🔴⚪ RIVER - BOCA 🔵🟡 NICK/ACTUAL X7 | HAXBALL ELITE",
  password: null,
  showInRoomList: true,
  maxPlayerCount: 22,
  noPlayer: true,
  token
}, {
  storage: {
    player_name: "HAXBALL ELITE"
  },
  onOpen: (room) => {
    console.log("Servidor creado:", room.link);
    room.onAfterRoomLink = (link) => {
      console.log("LINK DEL SERVIDOR:", link);
    };
  }
});
