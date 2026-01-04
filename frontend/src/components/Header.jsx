function Header() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Grand Hotel</div>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#rooms">Rooms</a></li>
          <li><a href="#amenities">Amenities</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <button className="book-btn">Book Now</button>
      </div>
    </nav>
  )
}

export default Header

