import React from 'react'
import { Link } from 'react-router-dom';

export function Contact() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <h1>Thong tin lien he</h1>
      <p>Emaik:nguyenvana@gmail.com</p>
      <p>So dien thoai:0912345678</p>
      <p>Linked:linked.com/in/nguyenvana</p>
    </div>
  );
}
