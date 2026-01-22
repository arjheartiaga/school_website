import React, { useState, useEffect } from 'react';
import './Alumni.css';

// Import local placeholder images
import alumni1 from  '../../utils/images/person1.jpg';
import alumni2 from  '../../utils/images/alumni2.jpg';
import alumni3 from  '../../utils/images/person3.jpg';
import alumni4 from  '../../utils/images/person4.jpg';
import alumni5 from  '../../utils/images/person5.jpg';

const AlumniTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filterYear, setFilterYear] = useState('all');

  // Mock data with local images
  useEffect(() => {
    const alumniData = [
      {
        id: 1,
        name: "Arcila Aguilar",
        graduationYear: 2025,
        degree: "BS in Information System",
        testimonial: "Danao Technological College was more than just a place of learning; it was a crucible where friendships were forged, dreams took shape, and character was tested. I remember the nervous excitement of my first the daunting feeling of being a small fish in a big pond. But soon enough, the faces became familiar, the classrooms felt like home, and the challenges transformed into opportunities.The teachers, with their unwavering dedication, were the unsung heroes of our education. Beyond academics, DTC  taught me valuable life lessons. I learned the importance of teamwork through group projects, the sting of failure through missed deadlines, and the elation of success through hard work and perseverance.I am grateful for the foundation it has provided, the friendships it has nurtured, and the person it has helped me become.Dtc will always hold a special place in my heart. It is not just a school; it is a community, a family, and a home away from home.",
        image: alumni1
      },
      {
        id: 2,
        name: "Brian Joshua Gumapac",
        graduationYear: 2025,
        degree: "Bachelor of Technical-Vocational Teacher Education Major in Food Service ",
        testimonial: "For me, college life at DTC or Danao Technical College is really challenging, especially since some instructors are strict about grades. And since it's education, I need to maintain my grades. Sometimes I get stressed when I can't pass projects or performance tasks on time, which affects my grades. But I manage, and there are also some instructors who are kind and understanding, so I'm okay. I was able to make it through until graduation.",
        image: alumni2
      },
      {
        id: 3,
        name: "Mhae calderon doroy",
        graduationYear: 2025,
        degree: "BS in Tourism Management",
        testimonial: "As one of the leading students of DTC, I would like to share my feedback regarding my experience as an ordinary learner. I have observed that this institution has a clear vision and a strong dedication to providing students with a promising future. The local government officials, in particular, are active and highly committed to the development of the school in Danao. Above all, Mr. Arnel Quiño the current president of DTC, is truly diligent and continually inspires students to complete their studies for a brighter future. Furthermore, the teachers are understanding and willing to help the students, to the point that we have come to regard them as friends because of their kindness. I am deeply grateful to DTC for helping me fulfill my dream of completing my education.",
        image: alumni3
      },
      {
        id: 4,
        name: "",
        graduationYear: 2025,
        degree: "BS in Information System",
        testimonial: "What I can say about DTC is that it’s a very good school with great teachers and great students. If DTC didn’t exist, many students in Danao would have to travel far, which would be very expensive. We’re really thankful for DTC because we now have a school close to home.If you want to take Criminology, Tourism, Education, or Information Systems, DTC offers all of these programs. DTC is a big help to us because the tuition is free and, most of all, it’s very accessible.Maybe DTC is still small for now, but I’m sure that in the future, our beloved DTC will grow even bigger.",
        image: alumni4
      },
      {
        id: 5,
        name: "",
        graduationYear: 2025,
        degree: "",
        testimonial: "DTC, ohh My Dear Alma Mater. They molded me into a proud individual who's always more confident and independent. Taught me to be strong to face every circumstance. DTC is one of the stepping stones that helped me reach my dreams. Padayon sa PAGLAMBO DTC!",
        image: alumni5
      },
       {
        id: 6,
        name: "",
        graduationYear: 2025,
        degree: "BS in Tourism Management",
        testimonial: "Overall, Danao Technological College provided me with a solid foundation in my field. I appreciate the training, the instructors, and the opportunities that prepared me for the real world.",
        image: alumni5
      },
    ];
    
    setTestimonials(alumniData);
  }, []);

  // Filter testimonials by graduation year
  const filteredTestimonials = filterYear === 'all' 
    ? testimonials 
    : testimonials.filter(alumni => alumni.graduationYear.toString() === filterYear);

  // Get unique years for filter
  const graduationYears = [...new Set(testimonials.map(alumni => alumni.graduationYear))].sort((a, b) => b - a);

  // Auto-rotate testimonials
  useEffect(() => {
    if (filteredTestimonials.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => 
        prevIndex === filteredTestimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    
    return () => clearInterval(interval);
  }, [filteredTestimonials.length, currentIndex]);

  // Handle next/prev navigation
  const nextTestimonial = () => {
    setCurrentIndex(prevIndex => 
      prevIndex === filteredTestimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex(prevIndex => 
      prevIndex === 0 ? filteredTestimonials.length - 1 : prevIndex - 1
    );
  };

  // Fallback image in case import fails
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkeT0iMC4zNWVtIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjOTk5Ij5BbHVtbmkgSW1hZ2U8L3RleHQ+PC9zdmc+';
  };

  return (
    <div className="alumni-testimonials">
      <div className="container">
        <header className="section-header">
          <h2>Alumni Success Stories</h2>
          <p>Hear from our graduates about their experiences and career journeys</p>
        </header>
        
        {/* Year Filter */}
        <div className="year-filter">
          <button 
            className={`filter-btn ${filterYear === 'all' ? 'active' : ''}`}
            onClick={() => {
              setFilterYear('all');
              setCurrentIndex(0);
            }}
          >
            All Years
          </button>
          {graduationYears.map(year => (
            <button 
              key={year}
              className={`filter-btn ${filterYear === year.toString() ? 'active' : ''}`}
              onClick={() => {
                setFilterYear(year.toString());
                setCurrentIndex(0);
              }}
            >
              Class of {year}
            </button>
          ))}
        </div>
        
        {/* Testimonials Display */}
        {filteredTestimonials.length > 0 ? (
          <div className="testimonials-container">
            <div className="testimonial-card">
              <div className="alumni-image">
                <img 
                  src={filteredTestimonials[currentIndex]?.image} 
                  alt={filteredTestimonials[currentIndex]?.name}
                  onError={handleImageError}
                />
              </div>
              
              <div className="testimonial-content">
                <div className="quote-mark">"</div>
                <p className="testimonial-text">
                  {filteredTestimonials[currentIndex]?.testimonial}
                </p>
                
                <div className="alumni-info">
                  <h3 className="alumni-name">{filteredTestimonials[currentIndex]?.name}</h3>
                  <p className="alumni-details">
                    {filteredTestimonials[currentIndex]?.degree}
                  </p>
                  <p className="graduation-year">
                    Class of {filteredTestimonials[currentIndex]?.graduationYear}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Navigation Controls */}
            <div className="navigation-controls">
              <button className="nav-btn prev-btn" onClick={prevTestimonial}>
                &lt;
              </button>
              
              <div className="indicators">
                {filteredTestimonials.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${index === currentIndex ? 'active' : ''}`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
              
              <button className="nav-btn next-btn" onClick={nextTestimonial}>
                &gt;
              </button>
            </div>
          </div>
        ) : (
          <div className="no-results">
            <p>No alumni testimonials found for the selected year.</p>
          </div>
        )}
        
        {/* Grid View for All Testimonials */}
        <div className="testimonials-grid">
          <h3>All Alumni</h3>
          <div className="grid">
            {filteredTestimonials.map((alumni, index) => (
              <div 
                key={alumni.id} 
                className={`grid-item ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
              >
                <div className="grid-image">
                  <img 
                    src={alumni.image} 
                    alt={alumni.name} 
                    onError={handleImageError}
                  />
                </div>
                <div className="grid-info">
                  <h4>{alumni.name}</h4>
                  <p>{alumni.degree}</p>
                  <p>Class of {alumni.graduationYear}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniTestimonials;