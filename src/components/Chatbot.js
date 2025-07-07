import React, { useState, useEffect, useRef } from 'react';
import { FaPaw, FaPaperPlane, FaTimes } from 'react-icons/fa';
import './Chatbot.css';

const Chatbot = () => {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionError, setConnectionError] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your Pet Care Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date().toISOString()
    }
  ]);
  
  const wasOpen = useRef(false);
  const messagesEndRef = useRef(null);
  
  // Backend API endpoints
  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
    
  const API_URL = `${API_BASE_URL}/chat`;
  const API_TEST_URL = `${API_BASE_URL}/test`;

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    scrollToBottom();
    
    // Show new message indicator if chat is closed and not the first message
    if (messages.length > 1 && !isOpen) {
      setHasNewMessage(true);
    }
  }, [messages, isOpen]);

  // Test backend connection on component mount
  useEffect(() => {
    const testBackendConnection = async () => {
      try {
        console.log('Testing backend connection to:', API_TEST_URL);
        const response = await fetch(API_TEST_URL);
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Backend connection test successful:', data);
        
        if (!data.success) {
          throw new Error(data.error || 'Invalid response from server');
        }
        
        setConnectionError(null);
      } catch (error) {
        console.error('Backend connection test failed:', error);
        setConnectionError(`Cannot connect to the backend server. ${error.message}`);
      }
    };

    if (isOpen) {
      testBackendConnection();
    }
  }, [API_TEST_URL, isOpen]);

  const getBotResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      return "Hello! I'm here to help with all your pet care questions. What would you like to know?";
    } else if (lowerInput.includes('dog') && lowerInput.includes('eat')) {
      return "Dogs should eat a balanced diet of high-quality dog food appropriate for their age, size, and activity level. Avoid feeding them chocolate, grapes, onions, and other toxic foods.";
    } else if (lowerInput.includes('cat') && lowerInput.includes('eat')) {
      return "Cats are obligate carnivores and need a diet high in protein. Feed them high-quality cat food, and ensure they have access to fresh water at all times.";
    } else if (lowerInput.includes('sick') || lowerInput.includes('not feeling well')) {
      return "If your pet is showing signs of illness such as vomiting, diarrhea, lethargy, or loss of appetite, it's important to contact your veterinarian immediately.";
    } else if (lowerInput.includes('exercise') || lowerInput.includes('activity')) {
      return "Most pets need daily exercise. Dogs typically need 30 minutes to 2 hours of exercise per day, while cats benefit from interactive play sessions. Small pets like rabbits and hamsters need space to run and play as well.";
    } else if (lowerInput.includes('grooming') || lowerInput.includes('bath')) {
      return "Grooming needs vary by pet. Dogs should be brushed regularly and bathed every 1-3 months. Cats generally groom themselves but may need help with brushing, especially long-haired breeds.";
    } else if (lowerInput.includes('training') || lowerInput.includes('behave')) {
      return "Positive reinforcement training works best for most pets. Use treats and praise to reward good behavior. Consistency and patience are key to successful training.";
    } else if (lowerInput.includes('vaccine') || lowerInput.includes('shots')) {
      return "Pets need regular vaccinations to stay healthy. Dogs typically need rabies, distemper, and other core vaccines. Cats need vaccines for rabies, feline leukemia, and other diseases. Consult your vet for a vaccination schedule.";
    } else if (lowerInput.includes('emergency') || lowerInput.includes('urgent')) {
      return "If your pet is in distress, having difficulty breathing, has been injured, or ingested something toxic, please contact your nearest emergency veterinary clinic immediately.";
    } else {
      const defaultResponses = [
        "I'm here to help with pet care questions. Could you provide more details?",
        "I'm not sure I understand. Could you rephrase your question about pet care?",
        "I'm still learning! Could you try asking about a specific pet care topic?",
        "I'm designed to help with pet care information. What would you like to know about your pet?",
        "I'm sorry, I don't have information about that specific question. Could you ask something else about pet care?"
      ];
      return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    const userMessageText = inputValue.trim();
    if (!userMessageText || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: userMessageText,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setConnectionError(null);

    try {
      console.log('Sending request to:', API_URL);
      console.log('Request payload:', { message: userMessageText });
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout
      
      const startTime = Date.now();
      let response;
      let responseText;
      
      try {
        console.log('Sending request to:', API_URL);
        console.log('With headers:', {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        });
        
        response = await fetch(API_URL, {
          method: 'POST',
          mode: 'cors',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            message: userMessageText
          }),
          signal: controller.signal
        });
        
        console.log('Received response status:', response.status);
        
        // Get the response as text first
        responseText = await response.text();
        
        // Try to parse it as JSON
        let data;
        try {
          data = JSON.parse(responseText);
          console.log('Response data:', data);
          
          if (!response.ok) {
            throw new Error(data.error || `HTTP error! status: ${response.status}`);
          }
          
          if (!data.success || !data.message) {
            throw new Error('Invalid response format from backend');
          }
          
          const botResponse = data.message;
          
          // Add bot response to messages
          setMessages(prev => [
            ...prev, 
            {
              id: Date.now() + 1,
              text: botResponse,
              sender: 'bot',
              timestamp: new Date().toISOString()
            }
          ]);
          
          return; // Success, exit the function
          
        } catch (jsonError) {
          console.error('Failed to parse JSON response:', jsonError);
          
          // If we got an HTML response, it's probably an error page
          if (responseText.trim().startsWith('<!DOCTYPE') || 
              responseText.trim().startsWith('<html>') ||
              response.headers.get('content-type')?.includes('text/html')) {
            throw new Error(`Server returned an HTML error page (${response.status} ${response.statusText}). The backend might be misconfigured.`);
          }
          
          throw new Error('Invalid JSON response from server');
        }
        
      } catch (error) {
        console.error('Error in fetch or JSON parsing:', error);
        
        // If we have response text but couldn't parse it as JSON
        if (responseText) {
          console.error('Response text:', responseText.substring(0, 200) + (responseText.length > 200 ? '...' : ''));
        }
        
        throw error; // Re-throw to be caught by the outer catch
      } finally {
        clearTimeout(timeoutId);
      }
      
    } catch (error) {
      console.error('Error sending message:', error);
      
      let errorMessage;
      if (error.name === 'AbortError') {
        errorMessage = 'The request timed out. Please try again.';
      } else if (error.message.includes('Failed to fetch')) {
        errorMessage = 'Could not connect to the server. Please check if the backend is running.';
      } else {
        errorMessage = error.message || 'An unknown error occurred';
      }
      
      // Get fallback response
      const fallbackResponse = getBotResponse(userMessageText);
      
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          text: `Error: ${errorMessage}\n\nUsing fallback response: ${fallbackResponse}`,
          sender: 'bot',
          isError: true,
          timestamp: new Date().toISOString()
        }
      ]);
      
      setConnectionError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const toggleChat = () => {
    const newState = !isOpen;
    setIsOpen(newState);
    
    // Reset new message indicator when opening the chat
    if (newState) {
      setHasNewMessage(false);
    }
    
    wasOpen.current = newState;
  };

  return (
    <div className={`chatbot-wrapper ${isOpen ? 'open' : ''}`}>
      <div 
        className={`chatbot-container ${isOpen ? 'open' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="chatbot-header">
          <div className="chatbot-title">
            <FaPaw className="chatbot-icon" />
            <h3>Pet Care Assistant</h3>
          </div>
          <div className="chatbot-controls">
            <div className={`connection-status ${connectionError ? 'error' : 'connected'}`}>
              {connectionError ? '⚠️ Offline' : '● Online'}
            </div>
            <button 
              className="chatbot-close"
              onClick={toggleChat}
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>
        </div>
        
        <div className="chatbot-messages">
          {connectionError && (
            <div className="error-message">
              <p>⚠️ Connection Error</p>
              <p>{connectionError}</p>
              <p>Using local responses only. Some features may be limited.</p>
            </div>
          )}
          
          {messages.map((message) => (
            <div 
              key={message.id}
              className={`message ${message.sender} ${message.isError ? 'error' : ''}`}
            >
              <div className="message-content">
                {message.text.split('\n').map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
                <span className="message-time">
                  {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              {message.sender === 'bot' && (
                <div className="message-avatar">
                  <FaPaw />
                </div>
              )}
            </div>
          ))}
          
          {isLoading && (
            <div className="message bot">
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
        
        <form className="chatbot-input" onSubmit={handleSendMessage}>
          <div className="input-wrapper">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              aria-label="Type your message"
            />
            <button 
              type="submit" 
              className="send-button"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Send message"
            >
              {isLoading ? (
                <div className="spinner"></div>
              ) : (
                <FaPaperPlane />
              )}
            </button>
          </div>
        </form>
      </div>
      
      {!isOpen && (
        <div className="chatbot-toggle-container">
          <button 
            className={`chatbot-toggle-button ${hasNewMessage ? 'has-notification' : ''}`}
            onClick={toggleChat}
            aria-label={hasNewMessage ? 'New message - Open chat' : 'Open chat'}
            aria-expanded="false"
            title="Chat with us"
          >
            <FaPaw className="chatbot-icon" />
            {hasNewMessage && (
              <span 
                className="notification-badge" 
                aria-hidden="true"
              >
                <span className="sr-only">New message</span>
              </span>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
