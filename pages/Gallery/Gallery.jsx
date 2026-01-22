import React, { useState, useMemo, useEffect, useRef } from "react";
import { FaPlay, FaTimes, FaChevronLeft, FaChevronRight, FaSearch } from "react-icons/fa";
import "./Gallery.css";
import 'bootstrap/dist/css/bootstrap.min.css';
// import Buttom from "../Buttom/Buttom";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [items, setItems] = useState([]);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Use video elements as poster directly
  const videoRefs = useRef({});

  useEffect(() => {
    fetch("http://localhost/react_backend/gallery/get_gallery.php")
      .then(res => res.json())
      .then(data => {
        console.log("Data received:", data);
        
        // Fix thumbnail paths
        const processedData = data.map(item => {
          // Ensure thumbnail has complete URL
          let thumbnail = item.thumbnail || '';
          
          // If thumbnail exists but is relative, prepend base URL
          if (thumbnail && !thumbnail.startsWith('http') && !thumbnail.startsWith('data:')) {
            const baseUrl = "http://localhost/react_backend/";
            // Remove any leading slashes
            thumbnail = thumbnail.replace(/^\//, '');
            item.thumbnail = `${baseUrl}${thumbnail}`;
          }
          
          // If no thumbnail for video, use a video preview approach
          if (item.type === 'video' && (!item.thumbnail || item.thumbnail === '')) {
            // Use a video element to show preview
            item.thumbnail = null; // We'll handle this differently
          }
          
          return item;
        });
        
        setItems(processedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setLoading(false);
      });
  }, []);

  const photoItems = items.filter(item => item.type === "image");
  const videoItems = items.filter(item => item.type === "video");

  const filteredMediaItems = useMemo(() => {
    if (!searchQuery.trim()) return items;
    const q = searchQuery.toLowerCase();
    return items.filter(item => 
      item.title.toLowerCase().includes(q) || 
      (item.description && item.description.toLowerCase().includes(q))
    );
  }, [items, searchQuery]);

  const openModal = (media, index) => {
    setSelectedMedia(media);
    setCurrentIndex(index);
    setVideoLoaded(false);
  };

  const closeModal = () => setSelectedMedia(null);

  const goToPrevious = () => {
    let sourceArray;
    if (activeTab === "photos") sourceArray = photoItems;
    else if (activeTab === "videos") sourceArray = videoItems;
    else sourceArray = filteredMediaItems;
    
    if (!sourceArray.length) return;
    const newIndex = currentIndex === 0 ? sourceArray.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedMedia(sourceArray[newIndex]);
    setVideoLoaded(false);
  };

  const goToNext = () => {
    let sourceArray;
    if (activeTab === "photos") sourceArray = photoItems;
    else if (activeTab === "videos") sourceArray = videoItems;
    else sourceArray = filteredMediaItems;
    
    if (!sourceArray.length) return;
    const newIndex = currentIndex === sourceArray.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedMedia(sourceArray[newIndex]);
    setVideoLoaded(false);
  };

  useEffect(() => {
    if (!selectedMedia) return;
    const handler = e => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [selectedMedia, currentIndex, activeTab]);

  const displayItems = useMemo(() => {
    if (activeTab === "photos") return photoItems;
    if (activeTab === "videos") return videoItems;
    return filteredMediaItems;
  }, [activeTab, photoItems, videoItems, filteredMediaItems]);

  // Get thumbnail URL - use actual video frame if available
  const getThumbnailUrl = (item) => {
    if (item.type === 'image') {
      return item.thumbnail || item.url || "https://via.placeholder.com/300x200/cccccc/969696?text=Photo";
    }
    
    // For videos, prioritize thumbnail, then use video with poster
    return item.thumbnail || item.url;
  };

  if (loading) {
    return (
      <div className="gallery-container">
        <h2 className="gallery-title">Photo & Video Gallery</h2>
        <div className="loading">Loading gallery...</div>
      </div>
    );
  }

  return (
    <div className="galleryss-container"><br></br>
      <h2 className="title">Photo & Video Gallery</h2>

      <div className="gallery-tabs">
        <button
          className={activeTab === "all" ? "active tab-button" : "tab-button"}
          onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
        >
          All Media ({items.length})
        </button>
        <button
          className={activeTab === "photos" ? "active tab-button" : "tab-button"}
          onClick={() => { setSearchQuery(""); setActiveTab("photos"); }}
        >
          Photos ({photoItems.length})
        </button>
        <button
          className={activeTab === "videos" ? "active tab-button" : "tab-button"}
          onClick={() => { setSearchQuery(""); setActiveTab("videos"); }}
        >
          Videos ({videoItems.length})
        </button>
      </div>

      {activeTab === "all" && (
        <div className="search-container">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search all media..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-search" onClick={() => setSearchQuery("")}>
                <FaTimes />
              </button>
            )}
          </div>
        </div>
      )}

      <div className="gallery-grid">
        {displayItems.length > 0 ? (
          displayItems.map((item, index) => {
            const thumbnailUrl = getThumbnailUrl(item);
            const isVideo = item.type === 'video';
            
            return (
              <div 
                key={item.id} 
                className="gallery-item" 
                onClick={() => openModal(item, index)}
              >
                <div className="thumbnail-container">
                  {isVideo ? (
                    // Video with poster or video element as thumbnail
                    <div className="video-thumbnail-wrapper">
                      {thumbnailUrl && thumbnailUrl.includes('http') ? (
                        // Use actual thumbnail image
                        <img 
                          src={thumbnailUrl}
                          className="gallery-thumbnail"
                          alt={item.title || "Video thumbnail"}
                          onError={(e) => {
                            // Fallback to video element if thumbnail fails
                            e.target.style.display = 'none';
                            const wrapper = e.target.parentElement;
                            const videoEl = document.createElement('video');
                            videoEl.src = item.url;
                            videoEl.muted = true;
                            videoEl.preload = "metadata";
                            videoEl.className = "video-thumbnail-preview";
                            wrapper.appendChild(videoEl);
                          }}
                        />
                      ) : (
                        // Use video element as thumbnail preview
                        <video 
                          src={item.url}
                          muted
                          preload="metadata"
                          className="video-thumbnail-preview"
                          onLoadedData={(e) => {
                            // Try to capture a frame at 2 seconds
                            e.target.currentTime = 2;
                          }}
                          onSeeked={(e) => {
                            // Video frame is ready
                          }}
                          onError={(e) => {
                            // Show fallback if video fails
                            e.target.style.display = 'none';
                            const wrapper = e.target.parentElement;
                            const img = document.createElement('img');
                            img.src = "https://via.placeholder.com/300x200/1e73be/ffffff?text=Video";
                            img.className = "gallery-thumbnail";
                            wrapper.appendChild(img);
                          }}
                        />
                      )}
                    </div>
                  ) : (
                    // Regular image
                    <img 
                      src={thumbnailUrl}
                      className="gallery-thumbnail"
                      alt={item.title || "Photo"}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x200/cccccc/969696?text=Photo";
                      }}
                    />
                  )}
                  
                  {isVideo && (
                    <div className="video-overlay">
                      <div className="play-button">
                        <FaPlay className="play-icon" />
                      </div>
                    </div>
                  )}
                  
                  <div className={`type-badge ${item.type}`}>
                    {item.type === 'image' ? 'PHOTO' : 'VIDEO'}
                  </div>
                </div>
                
                <div className="item-info">
                  <h4 className="item-title">{item.title || "Untitled"}</h4>
                  {item.description && (
                    <p className="item-description">{item.description.substring(0, 60)}...</p>
                  )}
                  <div className="item-date">{item.date || ""}</div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="no-media">
            {items.length === 0 ? (
              "No media found in database"
            ) : activeTab === "photos" ? (
              "No photos available"
            ) : activeTab === "videos" ? (
              "No videos available"
            ) : (
              "No media found matching search"
            )}
          </div>
        )}
      </div>

      {selectedMedia && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-button" onClick={closeModal}>
              <FaTimes />
            </button>
            
            <button className="nav-button prev-button" onClick={goToPrevious}>
              <FaChevronLeft />
            </button>

            <div className="modal-media-container">
              {selectedMedia.type === "image" ? (
                <img 
                  src={selectedMedia.url} 
                  className="modal-image" 
                  alt={selectedMedia.title} 
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/800x600/cccccc/969696?text=Photo+Not+Available";
                  }}
                />
              ) : (
                <div className="video-player-container">
                  {!videoLoaded && (
                    <div className="video-loading">
                      <img 
                        src={selectedMedia.thumbnail || "https://via.placeholder.com/800x450/1e73be/ffffff?text=Video"}
                        alt="Loading video..." 
                        className="video-poster"
                      />
                      <div className="loading-spinner"></div>
                    </div>
                  )}
                  
                  <video
                    ref={el => {
                      if (el && selectedMedia.type === 'video') {
                        videoRefs.current[selectedMedia.id] = el;
                      }
                    }}
                    controls
                    autoPlay
                    className={`modal-video ${videoLoaded ? 'loaded' : ''}`}
                    poster={selectedMedia.thumbnail}
                    onCanPlay={() => setVideoLoaded(true)}
                    onError={() => {
                      console.error("Video failed to load");
                      setVideoLoaded(true);
                    }}
                  >
                    <source src={selectedMedia.url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}
            </div>

            <button className="nav-button next-button" onClick={goToNext}>
              <FaChevronRight />
            </button>

            <div className="modal-info">
              <h3>{selectedMedia.title}</h3>
              {selectedMedia.description && <p>{selectedMedia.description}</p>}
              <div className="modal-meta">
                <span className={`media-type ${selectedMedia.type}`}>
                  {selectedMedia.type === "image" ? "Photo" : "Video"}
                </span>
                <span className="modal-date">{selectedMedia.date}</span>
              </div>
            </div>
          </div>
             
       
        </div>
      )}
    </div>
  );
  
};

export default Gallery;