import {useEffect, useState} from 'react';
import {formatDate, todayISO} from './dateUtils.js';

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [date, setDate] = useState(todayISO());
  const [bookingsOnDay, setBookingsOnDay] = useState([]);
  const [selected, setSelected] = useState(null); // roomId đang đặt
  const [form, setForm] = useState({title: '', startTime: '09:00', endTime: '10:00'});
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((r) => r.json()).then(setRooms);
  }, []);

  useEffect(() => {
    fetch(`/api/bookings?date=${date}`)
      .then((r) => r.json())
      .then(setBookingsOnDay);
    setSelected(null);
    setMessage('');
  }, [date]);

  const slotsByRoom = {};
  for (const b of bookingsOnDay) {
    if (!slotsByRoom[b.room_id]) slotsByRoom[b.room_id] = [];
    slotsByRoom[b.room_id].push(`${b.start_time}–${b.end_time}`);
  }

  const field = (name) => ({value: form[name], onChange: (e) => setForm({...form, [name]: e.target.value})});

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({roomId: String(selected), owner: 'Nam', date, ...form}),
    });
    const result = await res.json();
    if (res.ok) {
      setMessage('Đã đặt phòng thành công!');
      setSelected(null);
      setForm({title: '', startTime: '09:00', endTime: '10:00'});
      // reload slots
      fetch(`/api/bookings?date=${date}`).then((r) => r.json()).then(setBookingsOnDay);
    } else {
      setMessage(result.error);
    }
  };

  return (
    <div className="page">
      <h2>Phòng họp</h2>

      <div className="date-filter">
        <span>Ngày:</span>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <span style={{color: '#555'}}>{formatDate(date)}</span>
      </div>

      <div className="cards">
        {rooms.map((room) => {
          const slots = slotsByRoom[room.id] || [];
          return (
            <div key={room.id} className="card">
              <h3>{room.name}</h3>
              <p>Sức chứa: {room.capacity} người</p>
              {slots.length > 0
                ? slots.map((s) => <p key={s} className="booked-slots">{s} đã đặt</p>)
                : <p className="booked-slots">Còn trống cả ngày</p>
              }
              <button className="btn-primary" onClick={() => { setSelected(room.id); setMessage(''); }}>
                Đặt phòng này
              </button>
            </div>
          );
        })}
      </div>

      {selected && (
        <div style={{marginTop: 28}}>
          <h3 style={{marginBottom: 12}}>
            Đặt {rooms.find((r) => r.id === selected)?.name} — {formatDate(date)}
          </h3>
          <form className="booking-form" onSubmit={submit}>
            <label>
              Nội dung
              <input {...field('title')} required placeholder="Tên buổi họp" />
            </label>
            <label>
              Từ
              <input type="time" {...field('startTime')} required />
            </label>
            <label>
              Đến
              <input type="time" {...field('endTime')} required />
            </label>
            <div style={{display: 'flex', gap: 8}}>
              <button type="submit" className="btn-primary">Xác nhận đặt phòng</button>
              <button type="button" className="btn-outline" onClick={() => setSelected(null)}>Hủy bỏ</button>
            </div>
            {message && <p className="msg">{message}</p>}
          </form>
        </div>
      )}

      {!selected && message && <p className="msg" style={{marginTop: 16}}>{message}</p>}
    </div>
  );
}
