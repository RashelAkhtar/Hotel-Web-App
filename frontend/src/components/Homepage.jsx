function Homepage() {
  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Grand Hotel</h1>
          <p className="hero-subtitle">Experience Luxury Like Never Before</p>
          <div className="hero-buttons">
            <button className="btn-primary">Book Your Stay</button>
            <button className="btn-secondary">Explore Rooms</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="arrow"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>About Our Hotel</h2>
              <p className="lead">
                Nestled in the heart of the city, Grand Hotel offers an unparalleled experience 
                of luxury and comfort. With over 50 years of excellence in hospitality, we've 
                been serving guests with world-class amenities and impeccable service.
              </p>
              <p>
                Our hotel features elegantly designed rooms, award-winning restaurants, 
                state-of-the-art facilities, and a team dedicated to making your stay 
                unforgettable. Whether you're here for business or leisure, we ensure 
                every moment exceeds your expectations.
              </p>
              <div className="stats">
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Years of Excellence</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">200+</div>
                  <div className="stat-label">Luxury Rooms</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Happy Guests</div>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="image-placeholder">
                {/* <span>Hotel Image</span> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="rooms">
        <div className="container">
          <h2 className="section-title">Our Rooms & Suites</h2>
          <p className="section-subtitle">Choose from our selection of elegantly designed accommodations</p>
          <div className="rooms-grid">
            <div className="room-card">
              <div className="room-image1">
                {/* <span>Deluxe Room</span> */}
              </div>
              <div className="room-content">
                <h3>Deluxe Room</h3>
                <p>Spacious and comfortable rooms with modern amenities and stunning city views.</p>
                <div className="room-features">
                  <span>✓ King Bed</span>
                  <span>✓ City View</span>
                  <span>✓ Free WiFi</span>
                </div>
                <div className="room-price">From $150/night</div>
                <button className="btn-room">View Details</button>
              </div>
            </div>
            <div className="room-card">
              <div className="room-image2">
                {/* <span>Executive Suite</span> */}
              </div>
              <div className="room-content">
                <h3>Executive Suite</h3>
                <p>Premium suites with separate living area, perfect for business travelers.</p>
                <div className="room-features">
                  <span>✓ King Bed</span>
                  <span>✓ Living Room</span>
                  <span>✓ Premium WiFi</span>
                </div>
                <div className="room-price">From $250/night</div>
                <button className="btn-room">View Details</button>
              </div>
            </div>
            <div className="room-card">
              <div className="room-image3">
                {/* <span>Presidential Suite</span> */}
              </div>
              <div className="room-content">
                <h3>Presidential Suite</h3>
                <p>The ultimate luxury experience with panoramic views and exclusive amenities.</p>
                <div className="room-features">
                  <span>✓ King Bed</span>
                  <span>✓ Private Balcony</span>
                  <span>✓ Butler Service</span>
                </div>
                <div className="room-price">From $500/night</div>
                <button className="btn-room">View Details</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="amenities">
        <div className="container">
          <h2 className="section-title">Amenities & Services</h2>
          <p className="section-subtitle">Everything you need for a perfect stay</p>
          <div className="amenities-grid">
            <div className="amenity-item">
              <div className="amenity-icon">🏊</div>
              <h3>Swimming Pool</h3>
              <p>Outdoor infinity pool with stunning views</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🍽️</div>
              <h3>Fine Dining</h3>
              <p>Award-winning restaurants and bars</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">💆</div>
              <h3>Spa & Wellness</h3>
              <p>Full-service spa and fitness center</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🚗</div>
              <h3>Valet Parking</h3>
              <p>Complimentary valet parking service</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">📶</div>
              <h3>Free WiFi</h3>
              <p>High-speed internet throughout</p>
            </div>
            <div className="amenity-item">
              <div className="amenity-icon">🏋️</div>
              <h3>Fitness Center</h3>
              <p>24/7 state-of-the-art gym</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact/Booking Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Book Your Stay</h2>
              <p>Ready to experience luxury? Contact us or book directly online.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <strong>Address:</strong>
                  <p>123 Luxury Street, City Center, 12345</p>
                </div>
                <div className="contact-item">
                  <strong>Phone:</strong>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div className="contact-item">
                  <strong>Email:</strong>
                  <p>info@grandhotel.com</p>
                </div>
              </div>
            </div>
            <div className="booking-form">
              <h3>Quick Booking</h3>
              <form>
                <div className="form-group">
                  <label>Check-in</label>
                  <input type="date" />
                </div>
                <div className="form-group">
                  <label>Check-out</label>
                  <input type="date" />
                </div>
                <div className="form-group">
                  <label>Guests</label>
                  <select>
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>3 Guests</option>
                    <option>4+ Guests</option>
                  </select>
                </div>
                <button type="submit" className="btn-primary btn-full">Check Availability</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Homepage

