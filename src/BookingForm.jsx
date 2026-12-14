import {useEffect, useState} from 'react';
import {todayISO} from './dateUtils.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: todayISO(), startTime: '09:00', endTime: '10:00'};

export default function BookingForm() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/rooms').then((r) => r.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (e) => setForm({...form, [name]: e.target.value})});

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await res.json();
    setMessage(res.ok ? 'Đã đặt phòng thành công!' : result.error);
    if (res.ok) setForm({...empty, roomId: form.roomId});
  };

  return (
    <form className="booking-form" onSubmit={submit}>
      <label>
        Phòng
        <select {...field('roomId')}>
          {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </label>
      <label>
        Nội dung
        <input {...field('title')} required placeholder="Tên buổi họp" />
      </label>
      <label>
        Ngày
        <input type="date" {...field('date')} required />
      </label>
      <label>
        Từ
        <input type="time" {...field('startTime')} required />
      </label>
      <label>
        Đến
        <input type="time" {...field('endTime')} required />
      </label>
      <button type="submit" className="btn-primary">Đặt phòng</button>
      {message && <p className="msg">{message}</p>}
    </form>
  );
}
