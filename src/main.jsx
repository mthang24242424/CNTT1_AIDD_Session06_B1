import {createRoot} from 'react-dom/client';
import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';
import './styles.css';

const PAGES = [
  {id: 'home',       label: 'Đặt phòng'},
  {id: 'rooms',      label: 'Phòng họp'},
  {id: 'mybookings', label: 'Lịch của tôi'},
];

function App() {
  const [page, setPage] = useState('home');

  return (
    <>
      {/* Quy ước 1 & 12: logo đỏ, tab active gạch chân đỏ */}
      <nav className="app-nav">
        <span className="logo">Đặt phòng họp</span>
        {PAGES.map((p) => (
          <button
            key={p.id}
            className={`nav-btn${page === p.id ? ' active' : ''}`}
            onClick={() => setPage(p.id)}
          >
            {p.label}
          </button>
        ))}
      </nav>

      {page === 'home'       && <div className="page"><h2>Đặt phòng</h2><BookingForm /></div>}
      {page === 'rooms'      && <RoomsPage />}
      {page === 'mybookings' && <MyBookingsPage />}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
