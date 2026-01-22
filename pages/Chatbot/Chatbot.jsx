// src/pages/ChatBot/ChatBot.js
import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const ChatBot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Welcome to Danao Technological College! I'm your virtual assistant. I can help you with information about programs, admissions, student services, alumni relations, and general college information. How can I assist you today?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [quickActions, setQuickActions] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Enhanced DTC-specific responses
  const dtcResponses = {
    // Greetings
    'hello': 'Hello! Welcome to Danao Technological College. How can I help you explore our institution today?',
    'hi': 'Hi there! Ready to discover what DTC has to offer?',
    
    // For Prospective Students
    'what program do you offers': 'Danao Technological College offers the following programs:\n\n🎓 **Undergraduate Programs:**\n• BS in Information System (BSIS)\n• BS in Criminology (BSCRIM)\n• BS in Tourism Management (BSTM)\n• Bachelor in Technical Vocational Teacher Education (BTVTED)\n Which program are you interested in learning more about?',

    'what is the program': 'Danao Technological College offers the following programs:\n\n🎓 **Undergraduate Programs:**\n• BS in Information System (BSIS)\n• BS in Criminology (BSCRIM)\n• BS in Tourism Management (BSTM)\n• Bachelor in Technical Vocational Teacher Education (BTVTED)\n Which program are you interested in learning more about?',

    'what is the programs': 'Danao Technological College offers the following programs:\n\n🎓 **Undergraduate Programs:**\n• BS in Information System (BSIS)\n• BS in Criminology (BSCRIM)\n• BS in Tourism Management (BSTM)\n• Bachelor in Technical Vocational Teacher Education (BTVTED)\n Which program are you interested in learning more about?',

    'what is the program offers': 'Danao Technological College offers the following programs:\n\n🎓 **Undergraduate Programs:**\n• BS in Information System (BSIS)\n• BS in Criminology (BSCRIM)\n• BS in Tourism Management (BSTM)\n• Bachelor in Technical Vocational Teacher Education (BTVTED)\n Which program are you interested in learning more about?',

    'programs': 'Danao Technological College offers the following programs:\n\n🎓 **Undergraduate Programs:**\n• BS in Information System (BSIS)\n• BS in Criminology (BSCRIM)\n• BS in Tourism Management (BSTM)\n• Bachelor in Technical Vocational Teacher Education (BTVTED)\n\nWhich program are you interested in learning more about?',

    'admission requirements': '**General Admission Requirements:**\n\n📋 **For Freshmen:**\n• Original Form 138/137 (High School Card)\n• Certificate of Good Moral Character\n• PSA Birth Certificate (original & photocopy)\n• 2x2 ID pictures (4 copies)\n• Passing score in DTC Entrance Exam\n\n📋 **For Transferees:**\n• All freshmen requirements PLUS\n• Official Transcript of Records\n• Honorable Dismissal\n• Course Description for evaluation\n\nFor specific program requirements, please contact our Admissions Office.',

    'what is the admission requirements': '**General Admission Requirements:**\n\n📋 **For Freshmen:**\n• Original Form 138/137 (High School Card)\n• Certificate of Good Moral Character\n• PSA Birth Certificate (original & photocopy)\n• 2x2 ID pictures (4 copies)\n• Passing score in DTC Entrance Exam\n\n📋 **For Transferees:**\n• All freshmen requirements PLUS\n• Official Transcript of Records\n• Honorable Dismissal\n• Course Description for evaluation\n\nFor specific program requirements, please contact our Admissions Office.',

    'how to apply': '**Application Process:**\n\n1. **Submit Requirements** - Complete all admission documents\n2. **Take Entrance Exam** - Schedule your examination date\n3. **Interview** - Attend the admissions interview\n4. **Acceptance** - Receive notice of acceptance\n5. **Enrollment** - Complete enrollment procedures\n6. **Payment** - Settle fees\n\nYou can visit the Regitrar Office for more information.',

    'how to apply for Enrollment': '**Application Process:**\n\n1. **Submit Requirements** - Complete all admission documents\n2. **Take Entrance Exam** - Schedule your examination date\n3. **Interview** - Attend the admissions interview\n4. **Acceptance** - Receive notice of acceptance\n5. **Enrollment** - Complete enrollment procedures\n6. **Payment** - Settle tuition and fees\n\nYou can visit the Registrar Office for more information .',
  
    'facilities': '**Campus Facilities:**\n\n🏢 **Academic Facilities:**\n• Computer laboratories \n• Science and research laboratories\n• Library with online resources\n• Forensic Laboratory\n• Tourism Laboratory \n• Communication building',

    'location': '**Campus Location:**\n\n📍 **Main Campus:**\nDanao Technological College\n Sitio Baliko Poblacion Danao Bohol\n\n🚌 **Transportation:**\n• For short trips, a motorcycle is fine. For longer distances, you can use your motorcycle if you have one, or take the bus.\n\n🗺️ **Nearby Landmarks:**\n• Near Bus Station\n• Close to Danao Central Elementary School',

    'are there student organization in DTC': '**Student Organizations & Activities:**\n🎭 **Special Interest Groups:**\n• DTC Dance Troupe\n• Sports Teams (Basketball, Volleyball, etc.)\n\n📅 **Annual Activities:**\n• Foundation Day Celebration\n• Intramurals\n• Community Outreach Programs',

    'student organizations': '**Student Organizations & Activities:**\n **Special Interest Groups:**\n• DTC Dance Troupe\n• \n• Sports Teams (Basketball, Volleyball, etc.)\n\n📅 **Annual Activities:**\n• Foundation Day Celebration\n• Intramurals\n• Community Outreach Programs',

    // For Current Students
    'enroll in classes': '**Enrollment Process:**\n\n1. Check your assigned enrollment schedule\n3. Select your preferred courses and sections\n4. Get approval from your academic advisor\n5. Pay tuition fees at the Accounting Office\n6. Claim your enrollment certificate\n\nNeed help? Visit the Registrar\'s Office.',
    'academic calendar': '**Academic Calendar 2024:**\n\n📅 **First Semester:**\n• Enrollment: June 3-14, 2024\n• Classes: June 17 - October 25, 2024\n• Midterm Exams: August 19-23, 2024\n• Final Exams: October 21-25, 2024\n\n📅 **Second Semester:**\n• Enrollment: November 4-15, 2024\n• Classes: November 18, 2024 - March 28, 2025\n• Midterm Exams: January 20-24, 2025\n• Final Exams: March 24-28, 2025\n\nCheck the official website for updates.',
    'access grades': '**How to Access Grades Online:**\n\n1. Go to the DTC Student Portal\n2. Log in with your student ID and password\n3. Click "Academic Records"\n4. Select "Grade Report"\n5. Choose the semester\n6. View or print your grades\n\nFor grade concerns, contact your professor or the Registrar\'s Office.',
    'academic advising': '**Academic Advising Services:**\n\n👨‍🏫 **Available Advisors:**\n• Program Chairs for each department\n• Faculty advisors assigned per year level\n• Guidance counselors\n\n📍 **Contact Information:**\n• Office: Guidance and Counseling Center\n• Hours: Monday-Friday, 8:00 AM - 5:00 PM\n• Email: guidance@dtc.edu.ph\n• Phone: (032) 123-4567 loc. 123',
    'student organizations events': '**Getting Involved in Student Life:**\n\n🎉 **How to Join:**\n• Attend the Student Organization Fair (first month of semester)\n• Visit organization booths during recruitment week\n• Contact the Student Affairs Office for information\n• Check bulletin boards for meeting schedules\n\nUpcoming events are posted on official social media pages.',
    'apply for graduation': '**Graduation Application Process:**\n\n1. Check your academic standing with your advisor\n2. Complete all course requirements\n3. Submit graduation application form to Registrar\n4. Clear all financial obligations\n5. Return all library materials\n6. Attend graduation rehearsals\n\n**Deadlines:**\n• March Graduation: Apply by October\n• October Graduation: Apply by March',
    'library hours': '**Library Schedule & Resources:**\n\n🕒 **Operating Hours:**\n• Monday-Friday: 8:00 AM - 8:00 PM\n• Saturday: 9:00 AM - 5:00 PM\n• Sunday: Closed\n\n📚 **Available Resources:**\n• Books and reference materials\n• Online databases and e-journals\n• Computer stations\n• Study rooms and carrels\n• Printing and photocopying services',
    'technical issues': '**Technical Support:**\n\n💻 **For Student Portal Issues:**\n• Contact: MIS Department\n• Email: mis@dtc.edu.ph\n• Phone: (032) 123-4567 loc. 456\n• Office: Administration Building, 2nd Floor\n\n🕒 **Support Hours:**\n• Monday-Friday: 8:00 AM - 5:00 PM\n• Emergency support during exam periods',
    'update contact information': '**Updating Contact Information:**\n\n1. Log in to Student Portal\n2. Go to "My Profile" section\n3. Click "Edit Contact Information"\n4. Update your details\n5. Save changes\n\nFor verification or assistance, visit the Registrar\'s Office.',

    // For Alumni
    'stay connected': '**Stay Connected with DTC:**\n\n🌐 **Official Channels:**\n• DTC Website\n• Official Facebook Page: Danao Technological College',
    'request transcript': '**Requesting Transcript of Records:**\n\n1. Download request form from DTC website\n2. Submit completed form to Registrar\'s Office\n3. Present valid ID and alumni card\n4. Pay processing fee (₱250 per copy)\n5. Wait for processing (3-5 working days)\n\n**Options:**\n• Pick up at Registrar\'s Office\n• Delivery via courier (additional fee)',
   
    'alumni success stories': '**Alumni Success Stories:**\n\n⭐ **Featured Alumni:**\n• Maria Santos (BSIT 2015) - Senior Software Engineer at TechCorp\n• Juan Dela Cruz (BSCRIM 2012) - Police Chief Inspector\n• Anna Reyes (BSTM 2018) - Hotel Operations Manager\n\nShare your success story at alumni@dtc.edu.ph!',
   
    'alumni benefits': '**Alumni Association Benefits:**\n\n🎁 **Member Benefits:**\n•  Library access privileges\n• Networking events invitation\n• DTC publications subscription\n• Campus facility usage (with reservation)\n',
    'donate': '**Donation Opportunities:**\n\n💰 **Where Your Donation Goes:**\n• Student scholarship funds\n• Laboratory equipment upgrades\n• Library resource expansion\n• Campus facility improvements\n• Research and development\n\n**How to Donate:**\n• Online via DTC website\n• Bank transfer to DTC Development Fund\n• In-person at Accounting Office\n• Through alumni events',
    'job postings': '**Job Opportunities for Alumni:**\n\n💼 **Job Resources:**\n• DTC Career Portal (alumni access available)\n• Alumni LinkedIn Job Board\n• Campus recruitment events\n• Industry partnership programs\n\n**Employers:** Post jobs through our Industry Partnership Office.',

    // General Information
    'mission vision': '**Mission & Vision:**\n\n🎯 **Vision:**\nTo be a leading technological college producing competent professionals who contribute to national development.\n\n🎯 **Mission:**\nDanao Technological College is committed to providing quality education through innovative instruction, research, and community engagement to produce ethically-driven and globally competitive graduates.',
    'core values': '**Core Values:**\n\n⭐ **EXCELLENCE** - Commitment to highest standards\n⭐ **INTEGRITY** - Honesty and ethical conduct\n⭐ **SERVICE** - Dedication to community development\n⭐ **INNOVATION** - Creative and forward-thinking approach\n⭐ **RESPECT** - Value for diversity and individuality',
    'contact': '**Contact Information:**\n\n📍 **Address:**\nDanao Technological College\nPoblacion, Danao City, Cebu\nPhilippines 6004\n\n📞 **Telephone:** (032) 123-4567\n📱 **Mobile:** +63 912 345 6789\n📧 **Email:** info@dtc.edu.ph\n🌐 **Website:** www.danaotechnologicalcollege.edu.ph\n\n🕒 **Office Hours:**\nMonday - Friday: 8:00 AM - 5:00 PM\nSaturday: 8:00 AM - 12:00 NN',
    'news announcements': '**Latest News & Announcements:**\n\n📢 **Stay Updated Through:**\n• Official DTC Website News Section\n• DTC Official Facebook Page\n• Campus bulletin boards\n• Student and faculty email announcements\n• DTC Mobile App notifications\n\nFor urgent announcements, check our social media pages.',
    'policies procedures': '**College Policies & Procedures:**\n\n📋 **Available Policies:**\n• Student Handbook (available at Registrar)\n• Faculty Manual\n• Administrative Procedures\n• Code of Conduct\n• Academic Policies\n\nAll policy documents are available at the Library and Administrative Offices.',
    'safety security': '**Campus Safety & Security:**\n\n🚨 **Security Measures:**\n• 24/7 security personnel\n• CCTV surveillance system\n• Emergency response team\n• Well-lit campus pathways\n• Security checkpoints\n\n🚨 **Emergency Protocols:**\n• Fire drills conducted regularly\n• First aid stations available\n• Emergency contact numbers posted\n• Disaster preparedness training',
    'accreditations': '**Accreditations & Recognizations:**\n\n🏆 **Government Recognition:**\n• CHED Recognized Programs\n• TESDA Accredited Training Center\n• ISO 9001:2015 Certified\n\n🏆 **Professional Accreditations:**\n• PACUCOA Accredited Programs\n• Industry Partnership Certifications\n\nDetailed accreditation information available at the Quality Assurance Office.',
    'sustainability': '**Sustainability Initiatives:**\n\n🌿 **Environmental Programs:**\n• Waste segregation and recycling\n• Energy conservation measures\n• Water conservation systems\n• Green campus landscaping\n• Environmental awareness campaigns\n\n♻️ **Future Plans:**\n• Solar panel installation\n• Rainwater harvesting system\n• Organic garden development\n• Electric vehicle charging stations',

    
    // Help
    'help': 'I can help you with information about:\n\n🎓 **Prospective Students:** Programs, Admissions, Tuition, Scholarships\n👨‍🎓 **Current Students:** Enrollment, Academics, Campus Life\n🎉 **Alumni:** Transcripts, Networking, Support\n🏫 **General Info:** Mission, Contact, Policies, Events\n\nWhat would you like to know?',
    'what can you do': 'I can provide information about:\n• Academic programs and courses\n• Admission requirements and process\n• Tuition fees and scholarships\n• Campus facilities and location\n• Student services and activities\n• Alumni relations and services\n• College policies and procedures\n• Contact information and office hours',

    // Default
    'default': "I'm here to help you with information about Danao Technological College! You can ask me about academic programs, admissions, student services, alumni relations, or use the quick actions below for faster assistance."
  };

  // Enhanced quick actions
  const quickActionsList = [
    { label: 'Academic Programs', action: 'show_programs', icon: '📚' },
    { label: 'Admission Process', action: 'show_admissions', icon: '🎓' },
    { label: 'Campus Facilities', action: 'show_campus', icon: '🏫' },
    { label: 'Contact Info', action: 'show_contact', icon: '📞' },
    { label: 'Alumni Services', action: 'show_alumni', icon: '🎉' },
    { label: 'Scholarships', action: 'show_scholarships', icon: '💰' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for multiple keywords and prioritize more specific matches
    const keywordMatches = [];
    
    for (const [keyword, response] of Object.entries(dtcResponses)) {
      if (lowerMessage.includes(keyword)) {
        keywordMatches.push({ keyword, response, index: lowerMessage.indexOf(keyword) });
      }
    }
    
    // Sort by position in the message (earlier matches might be more relevant)
    keywordMatches.sort((a, b) => a.index - b.index);
    
    if (keywordMatches.length > 0) {
      return { text: keywordMatches[0].response, type: 'text' };
    }
    
    return { text: dtcResponses.default, type: 'text' };
  };

  const handleQuickAction = (action) => {
    let response = '';
    
    switch (action) {
      case 'show_programs':
        response = dtcResponses['what programs'];
        break;
      case 'show_admissions':
        response = dtcResponses['admission requirements'];
        break;
      case 'show_tuition':
        response = dtcResponses['tuition fee'];
        break;
      case 'show_campus':
        response = dtcResponses['facilities'];
        break;
      case 'show_student_life':
        response = "**Student Life at DTC:**\n\n🎉 **Activities & Organizations:**\n• Over 15 student organizations\n• Annual cultural festivals\n• Sports competitions\n• Academic clubs\n• Community service projects\n\n🏆 **Achievements:**\n• Regional competition winners\n• Research presentations\n• Community impact projects\n• Industry partnerships\n\nGet involved and make the most of your DTC experience!";
        break;
      case 'show_contact':
        response = dtcResponses['contact'];
        break;
      case 'show_alumni':
        response = "**Alumni Services:**\n\n📋 **Services Available:**\n• Transcript requests\n• Career counseling\n• Networking events\n• Continuing education\n• Campus facility access\n\n🎓 **Alumni Benefits:**\n• Library privileges\n• Career portal access\n• Event invitations\n• Professional development\n\nContact: alumni@dtc.edu.ph";
        break;
      case 'show_scholarships':
        response = dtcResponses['scholarship'];
        break;
      default:
        response = dtcResponses.default;
    }
    
    return response;
  };

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setQuickActions(false);
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponseData = getBotResponse(inputValue);
      const botResponse = {
        id: messages.length + 2,
        ...botResponseData,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleQuickActionClick = (action) => {
    const userMessage = {
      id: messages.length + 1,
      text: action.label,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setQuickActions(false);
    setIsTyping(true);

    setTimeout(() => {
      const responseText = handleQuickAction(action.action);
      const botResponse = {
        id: messages.length + 2,
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Welcome to Danao Technological College! I'm your virtual assistant. I can help you with information about programs, admissions, student services, alumni relations, and general college information. How can I assist you today?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text'
      }
    ]);
    setQuickActions(true);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chatbot-container">
      {/* Chat Button */}
      {!isOpen && (
        <button className="chatbot-toggle-btn" onClick={toggleChat}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
          </svg>
          DTC Assistant
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-title">
              <div className="chatbot-avatar">🏫</div>
              <div>
                <h3>DTC Assistant</h3>
                <span className="status">Your DTC Information Guide</span>
              </div>
            </div>
            <div className="chatbot-actions">
              <button className="action-btn" onClick={clearChat} title="Clear chat">
                🗑️
              </button>
              <button className="action-btn" onClick={toggleChat} title="Close chat">
                ✕
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              >
                <div className="message-content">
                  <p>{message.text}</p>
                  <span className="message-time">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
              </div>
            ))}
            
            {/* Quick Actions */}
            {quickActions && (
              <div className="quick-actions">
                <p className="quick-actions-title">Quick Navigation:</p>
                <div className="quick-actions-grid">
                  {quickActionsList.map((action, index) => (
                    <button
                      key={index}
                      className="quick-action-btn"
                      onClick={() => handleQuickActionClick(action)}
                    >
                      <span className="action-icon">{action.icon}</span>
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {isTyping && (
              <div className="message bot-message">
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area - Search Bar Style */}
          <div className="chatbot-input-container">
            <div className="search-input-wrapper">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="#666">
                <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about programs, admissions, student services, alumni, or type 'help'..."
                className="chatbot-input"
              />
              {inputValue && (
                <button
                  onClick={handleSendMessage}
                  className="send-button"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                </button>
              )}
            </div>
            <div className="input-hint">
              Try: "programs", "admission requirements", "tuition fees", or "contact information"
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;