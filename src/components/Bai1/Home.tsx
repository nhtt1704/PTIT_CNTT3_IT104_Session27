import React from 'react'
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> 
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <h1>Chao mung den voi ung dung gioi thieu ban than</h1>
      <p>Day la ung dung don gian giup ban hieu them ve toi.Hay kham pha cac trang con lai de biet them chi tiet</p>
    </div>
  );
}
