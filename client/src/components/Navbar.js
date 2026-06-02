import React from 'react';
import '../css/Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="navbar">
      <p style={{color:"white", marginLeft:"6%", fontWeight:"Bold", fontSize:"30px", marginTop:"5%"}}>Molting</p>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>首頁</NavLink>
        </li>
        <li>
          <NavLink to="/TaskOverview" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>事務總覽</NavLink>
        </li>
        <li>
          <NavLink to="/SelfSpace" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}> 個人資料庫</NavLink>
        </li>
        <li>
          <NavLink to="/WorkingHabitsPage" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>個人工作習慣</NavLink>
        </li>
      </ul>
      {currentUser && (
        <div style={{position:"absolute", bottom:"20px", left:"6%", color:"white"}}>
          <p style={{fontSize:"14px", margin:"0 0 8px 0"}}>{currentUser.displayName || currentUser.email}</p>
          <button onClick={handleLogout} style={{
            background:"transparent", border:"1px solid rgba(255,255,255,0.5)",
            color:"white", padding:"6px 16px", borderRadius:"6px", cursor:"pointer", fontSize:"13px"
          }}>登出</button>
        </div>
      )}
    </div>
  );
}

export default Navbar;
