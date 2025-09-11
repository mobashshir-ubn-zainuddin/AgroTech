import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Mic, Plus, ArrowUp, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from 'react-i18next';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  fileName?: string;
  audioUrl?: string;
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
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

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

  const handleMicClick = async () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      if (mediaRecorderRef.current) {
        mediaRecorderRef.current.stop();
      }
      return;
    }
    
    try {
      // Start recording
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };
      
      mediaRecorder.onstop = async () => {
        // Process the recorded audio
        await processAudio();
        
        // Stop all tracks to release the microphone
        stream.getTracks().forEach(track => track.stop());
      };
      
      // Start recording
      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert(t('chatbot.microphoneError', 'Error accessing microphone. Please check your permissions.'));
    }
  };
  
  const processAudio = async () => {
    if (audioChunksRef.current.length === 0) return;
    
    try {
      setIsProcessingVoice(true);
      
      // Create audio blob and convert to base64
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
      const base64Audio = await blobToBase64(audioBlob);
      
      // Add user message with loading indicator
      const userMessageId = Date.now().toString();
      const userMessage: Message = {
        id: userMessageId,
        text: t('chatbot.processing', 'Processing your voice message...'),
        sender: 'user',
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      // Send to backend
      const response = await fetch('http://localhost:8000/voice/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ audio: base64Audio }),
      });
      
      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }
      
      const data = await response.json();
      
      // Update user message with transcript
      setMessages(prev => 
        prev.map(msg => 
          msg.id === userMessageId 
            ? { ...msg, text: data.transcript } 
            : msg
        )
      );
      
      // Add bot response
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer,
        sender: 'bot',
        timestamp: new Date(),
        audioUrl: data.audio_url,
      };
      
      setMessages(prev => [...prev, botMessage]);
      
      // Play the audio response
      const audio = new Audio(`http://localhost:8000${data.audio_url}`);
      audio.play();
      
    } catch (error) {
      console.error('Error processing audio:', error);
      alert(t('chatbot.processingError', 'Error processing your voice message.'));
    } finally {
      setIsProcessingVoice(false);
    }
  };
  
  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          // Remove the data URL prefix (e.g., 'data:audio/wav;base64,')
          const base64String = reader.result.split(',')[1];
          resolve(base64String);
        } else {
          reject(new Error('Failed to convert blob to base64'));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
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
                    {message.audioUrl && message.sender === 'bot' && (
                      <div className="mt-2">
                        <audio 
                          className="hidden" 
                          src={`http://localhost:8000${message.audioUrl}`} 
                          autoPlay 
                        />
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
                  variant={isRecording ? "destructive" : "ghost"}
                  className="h-8 w-8 rounded-full"
                  onClick={handleMicClick}
                  disabled={isProcessingVoice}
                >
                  {isProcessingVoice ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mic className={`h-4 w-4 ${isRecording ? 'animate-pulse' : ''}`} />
                  )}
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