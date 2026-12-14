import {useEffect, useState} from 'react';
import {formatDate} from './dateUtils.js';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    fetch('/api/bookings')
      .then((r) => r.json())
      .then((data) => {
        // Chỉ hiển thị lịch của người dùng hiện tại (Nam)
        setBookings(data.filter((b) => b.owner === 'Nam'));
        setLoading(false);
      });
  };

  useEffect(load, []);

  const cancel = async (id, title) => {
    // Quy ước 5: xác nhận trước khi hủy
    const ok = window.confirm(`Bạn có chắc muốn hủy lịch "${title}" không?`);
    if (!ok) return;
    await fetch(`/api/bookings/${id}`, {method: 'PATCH'});
    load();
  };

  if (loading) return <div className="page"><p>Đang tải...</p></div>;

  return (
    <div className="page">
      <h2>Lịch của tôi</h2>
      {bookings.length === 0 ? (
        <p>Chưa có lịch đặt nào.</p>
      ) : (
        <div className="cards">
          {bookings.map((b) => (
            <div key={b.id} className="card">
              <h3>{b.title}</h3>
              <p>{b.room_name}</p>
              {/* Quy ước 2: ngày hiển thị DD/MM/YYYY */}
              <p>{formatDate(b.date)} · {b.start_time}–{b.end_time}</p>
              {/* Quy ước 9: badge trạng thái */}
              <span className={b.status === 'confirmed' ? 'badge badge-confirmed' : 'badge badge-cancelled'}>
                {b.status === 'confirmed' ? 'Đã đặt' : 'Đã hủy'}
              </span>
              {/* Quy ước 10: nút outline, chỉ hiện khi chưa hủy */}
              {b.status !== 'cancelled' && (
                <div>
                  <button className="btn-outline" onClick={() => cancel(b.id, b.title)}>
                    Hủy lịch
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
