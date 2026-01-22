import React, { useRef, useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Announcements.css";

export default function NewsAnnouncements() {
  const scrollRef = useRef(null);
  const cardRef = useRef(null);
  const [cardWidth, setCardWidth] = useState(0);

  const [show, setShow] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState(null);

  // ✅ State for fetched announcements
  const [slides, setSlides] = useState([]);

  // ✅ Fetch from backend (PHP)
  useEffect(() => {
    fetch("https://dtcwebsite.danaotechnologicalcollege.net/api/get_announcements.php")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched announcements:", data);
        setSlides(
          data.map((item) => ({
            image: item.image,
            title: item.title,
            text: item.text,
          }))
        );
        // ⬇️ Ensure cardWidth recalculates after slides loaded
        setTimeout(() => {
          if (cardRef.current) {
            setCardWidth(cardRef.current.offsetWidth + 20);
          }
        }, 200);
      })
      .catch((err) => console.error("Error fetching announcements:", err));
  }, []);

  const handleShow = (slide) => {
    setSelectedSlide(slide);
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const scrollLeft = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };
  const scrollRight = () => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  // ✅ Update card width on resize
  useEffect(() => {
    const updateWidth = () => {
      if (cardRef.current) {
        setCardWidth(cardRef.current.offsetWidth + 20);
      }
    };
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // ✅ Auto slide only if slides exist & cardWidth is ready
  useEffect(() => {
    if (slides.length === 0 || cardWidth === 0) return;

    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const maxScroll =
        scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
      if (scrollRef.current.scrollLeft >= maxScroll - cardWidth) {
        scrollRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [slides, cardWidth]);

  return (
    <div className="news-section py-5 bg-light">
      <div className="container position-relative">
        <h2 className="text-center mb-4 text-success">News and Announcements</h2>

        {slides.length > 0 && (
          <>
            <button className="arrow-btn left" onClick={scrollLeft}>
              &#10094;
            </button>
            <button className="arrow-btn right" onClick={scrollRight}>
              &#10095;
            </button>
          </>
        )}

        <div className="scroll-row" ref={scrollRef}>
          {slides.length > 0 ? (
            slides.map((slide, index) => (
              <div
                className="news-card"
                key={index}
                ref={index === 0 ? cardRef : null}
                onClick={() => handleShow(slide)}
              >
                <img src={slide.image} alt={slide.title} />
                <div className="card-body">
                  <h5>{slide.title}</h5>
                  <p>{slide.text}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center w-100 py-5">
              <p className="text-muted mb-0">No announcements available</p>
            </div>
          )}
        </div>

        {/* Modal */}
        <div
          className={`modal fade ${show ? "show d-block" : ""}`}
          tabIndex="-1"
          onClick={handleClose}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">{selectedSlide?.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleClose}
                ></button>
              </div>
              <div className="modal-body text-center">
                {selectedSlide && (
                  <img
                    src={selectedSlide.image}
                    alt={selectedSlide.title}
                    className="img-fluid rounded shadow"
                  />
                )}
                <p className="mt-3">{selectedSlide?.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
