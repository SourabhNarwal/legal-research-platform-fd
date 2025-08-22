import { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'ai',
      content: 'Hello! I\'m your AI legal assistant. How can I help you today?'
    }
  ]);

  const addMessage = (message) => {
    setChatHistory(prev => [...prev, message]);
  };

  const clearChat = () => {
    setChatHistory([
      {
        type: 'ai',
        content: 'Hello! I\'m your AI legal assistant. How can I help you today?'
      }
    ]);
  };

  return (
    <ChatContext.Provider value={{ chatHistory, addMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}; 