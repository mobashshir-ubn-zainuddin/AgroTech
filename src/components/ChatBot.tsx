import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Mic, Plus, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from 'react-i18next';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  fileName?: string;
}

const ChatBot = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    // Load messages from localStorage if available
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [];
  });
  const [inputValue, setInputValue] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  // Scroll to bottom of chat when messages change
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Auto-resize textarea as user types
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(
        textareaRef.current.scrollHeight,
        150 // Max height in pixels
      )}px`;
      setIsExpanded(textareaRef.current.scrollHeight > 38); // 38px is approx single line height
    }
  }, [inputValue]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const sendMessage = () => {
    if (inputValue.trim() === '') return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: 'This is a placeholder response.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  const handleMicClick = () => {
    alert(t('chatbot.voiceInputSoon', 'Voice input coming soon.'));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: t('chatbot.fileUploaded', 'File uploaded:'),
      sender: 'user',
      timestamp: new Date(),
      fileName: file.name,
    };

    setMessages((prev) => [...prev, newUserMessage]);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: t('chatbot.fileReceived', 'I received your file. This is a placeholder response.'),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1000);

    // Reset the file input
    e.target.value = '';
  };

  return (
    <>
      {/* Floating chat button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 p-4 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-transform hover:scale-110 z-50"
        aria-label={t('chatbot.openChat', 'Open chat')}
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Full-screen chat overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex flex-col">
          {/* Chat header */}
          <div className="p-4 border-b flex justify-between items-center bg-card">
            <h2 className="text-xl font-bold flex items-center">
              <MessageCircle className="h-5 w-5 mr-2 text-primary" />
              AgriBot
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleChat}
              aria-label={t('chatbot.closeChat', 'Close chat')}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Chat messages area */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
          >
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-center">
                  {t('chatbot.startConversation', 'Start a conversation with AgriBot')}
                </p>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}
                  >
                    <p>{message.text}</p>
                    {message.fileName && (
                      <div className="mt-2 p-2 bg-background/50 rounded text-sm">
                        📎 {message.fileName}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Chat input area */}
          <div className="p-4 border-t bg-card">
            <div className="relative flex items-end rounded-lg border bg-background shadow-sm">
              <Textarea
                ref={textareaRef}
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={t('chatbot.typeMessage', 'Type a message...')}
                className="min-h-10 resize-none border-0 p-3 pr-14 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <div className="absolute bottom-1 right-1 flex space-x-1">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.txt,.doc,.docx,image/*"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 rounded-full"
                  onClick={handleMicClick}
                >
                  <Mic className="h-4 w-4" />
                </Button>
                <label htmlFor="file-upload">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 rounded-full cursor-pointer"
                    tabIndex={-1}
                    asChild
                  >
                    <span>
                      <Plus className="h-4 w-4" />
                    </span>
                  </Button>
                </label>
                <Button
                  type="button"
                  size="icon"
                  className={`h-8 w-8 rounded-full ${!inputValue.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={sendMessage}
                  disabled={!inputValue.trim()}
                >
                  <ArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;