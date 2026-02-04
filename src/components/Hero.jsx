import React, { useState, useEffect } from "react";

const carouselImages = [
  "https://images.pexels.com/photos/8376318/pexels-photo-8376318.jpeg?auto=compress&cs=tinysrgb&w=1200", // Doctor photo
  "https://images.pexels.com/photos/48603/pexels-photo-48603.jpeg?auto=compress&cs=tinysrgb&w=1200", // Stethoscope
  "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1200", // Appointment banner
];

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Automatic slide change
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + carouselImages.length) % carouselImages.length,
    );
  };

  return (
    <div style={styles.heroWrapper}>
      {/* Left Button */}
      <button onClick={prevSlide} style={{ ...styles.arrowBtn, left: "10px" }}>
        ❮
      </button>

      {/* Images */}
      <div style={styles.imageContainer}>
        {carouselImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="banner"
            style={{
              ...styles.bannerImg,
              opacity: index === currentIndex ? 1 : 0,
              zIndex: index === currentIndex ? 1 : 0,
            }}
          />
        ))}
      </div>

      {/* Right Button */}
      <button onClick={nextSlide} style={{ ...styles.arrowBtn, right: "10px" }}>
        ❯
      </button>

      {/* Dots Indicator */}
      <div style={styles.dotGroup}>
        {carouselImages.map((_, i) => (
          <span
            key={i}
            style={{
              ...styles.dot,
              backgroundColor: i === currentIndex ? "#fff" : "#bbb",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  heroWrapper: {
    width: "100%",
    height: "400px", // Meeru adigina height pixels lo
    position: "relative",
    overflow: "hidden",
    backgroundColor: "#fff", // Black shade raakunda white background
  },
  imageContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  bannerImg: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    position: "absolute",
    top: 0,
    left: 0,
    transition: "opacity 0.8s ease-in-out", // Fast yet smooth transition
  },
  arrowBtn: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    backgroundColor: "rgba(0,0,0,0.3)",
    color: "white",
    border: "none",
    padding: "15px 10px",
    cursor: "pointer",
    zIndex: 10,
    borderRadius: "5px",
    fontSize: "20px",
  },
  dotGroup: {
    position: "absolute",
    bottom: "15px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    zIndex: 5,
  },
  dot: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    transition: "0.3s",
  },
};

export default Hero;
