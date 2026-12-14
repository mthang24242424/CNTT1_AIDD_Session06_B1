import {createServer} from 'node:http';
import {db} from './db.js';

const send = (res, status, body) => {
  res.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  res.end(JSON.stringify(body));
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  // GET /api/rooms
  if (req.method === 'GET' && url.pathname === '/api/rooms') {
    return send(res, 200, db.prepare('SELECT * FROM rooms').all());
  }

  // GET /api/bookings?date=YYYY-MM-DD  — trả lịch đặt theo ngày (cho màn Phòng họp)
  if (req.method === 'GET' && url.pathname === '/api/bookings') {
    const date = url.searchParams.get('date');
    const rows = date
      ? db.prepare(
          "SELECT b.*, r.name AS room_name FROM bookings b JOIN rooms r ON b.room_id = r.id WHERE b.date = ? AND b.status != 'cancelled'",
        ).all(date)
      : db.prepare(
          'SELECT b.*, r.name AS room_name FROM bookings b JOIN rooms r ON b.room_id = r.id ORDER BY b.date, b.start_time',
        ).all();
    return send(res, 200, rows);
  }

  // POST /api/bookings
  if (req.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const {roomId, owner, title, date, startTime, endTime} = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(res, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare(
        "SELECT id FROM bookings WHERE room_id = ? AND date = ? AND start_time < ? AND end_time > ? AND status != 'cancelled'",
      )
      .get(roomId, date, endTime, startTime);
    if (clash) return send(res, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare(
      'INSERT INTO bookings (room_id, owner, title, date, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ).run(roomId, owner, title, date, startTime, endTime, 'confirmed');
    return send(res, 201, {ok: true});
  }

  // PATCH /api/bookings/:id  — đổi status thành cancelled (không xóa)
  if (req.method === 'PATCH' && url.pathname.startsWith('/api/bookings/')) {
    const id = url.pathname.split('/')[3];
    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id);
    return send(res, 200, {ok: true});
  }

  return send(res, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
