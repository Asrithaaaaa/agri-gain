import { useState } from 'react';
import { MessageCircle, X, Mic, Send, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

type Language = 'en' | 'ta' | 'te';

const translations = {
  en: {
    greeting: "Hello! I'm your AI farming assistant. How can I help you today?",
    placeholder: "Type your message...",
    title: "AI Farming Assistant"
  },
  ta: {
    greeting: "வணக்கம்! நான் உங்கள் AI விவசாய உதவியாளர். நான் எப்படி உதவ முடியும்?",
    placeholder: "உங்கள் செய்தியை தட்டச்சு செய்யவும்...",
    title: "AI விவசாய உதவியாளர்"
  },
  te: {
    greeting: "నమస్కారం! నేను మీ AI వ్యవసాయ సహాయకుడిని. నేను ఎలా సహాయం చేయగలను?",
    placeholder: "మీ సందేశాన్ని టైప్ చేయండి...",
    title: "AI వ్యవసాయ సహాయకుడు"
  }
};

const mockResponses = {
  en: [
    "I can help you with information about crop diseases.",
    "Would you like to know about the current market prices?",
    "I can provide weather forecasts for your region.",
    "Let me assist you with sustainable farming practices."
  ],
  ta: [
    "பயிர் நோய்கள் பற்றிய தகவல்களில் நான் உங்களுக்கு உதவ முடியும்.",
    "தற்போதைய சந்தை விலைகளைப் பற்றி தெரிந்து கொள்ள விரும்புகிறீர்களா?",
    "உங்கள் பகுதிக்கான வானிலை முன்னறிவிப்புகளை வழங்க முடியும்.",
    "நிலையான விவசாய முறைகளில் நான் உங்களுக்கு உதவுகிறேன்."
  ],
  te: [
    "పంట వ్యాధుల గురించిన సమాచారంతో నేను మీకు సహాయం చేయగలను.",
    "ప్రస్తుత మార్కెట్ ధరల గురించి తెలుసుకోవాలనుకుంటున్నారా?",
    "మీ ప్రాంతానికి వాతావరణ సూచనలను అందించగలను.",
    "స్థిరమైన వ్యవసాయ పద్ధతులలో నేను మీకు సహాయం చేస్తాను."
  ]
};

export function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: translations[language].greeting, isUser: false },
  ]);
  const [input, setInput] = useState('');

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setMessages([{ text: translations[newLanguage].greeting, isUser: false }]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages([...messages, { text: input, isUser: true }]);
    setInput('');

    // Simulate AI response with language-specific responses
    setTimeout(() => {
      const randomResponse = mockResponses[language][Math.floor(Math.random() * mockResponses[language].length)];
      setMessages(prev => [...prev, {
        text: randomResponse,
        isUser: false
      }]);
    }, 1000);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 bg-primary-600 text-white p-4 rounded-full shadow-lg z-50"
        onClick={() => setIsOpen(true)}
      >
        <MessageCircle size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-6 w-96 bg-white rounded-lg shadow-xl z-50"
          >
            <div className="p-4 border-b flex justify-between items-center bg-primary-600 text-white rounded-t-lg">
              <h3 className="font-semibold">{translations[language].title}</h3>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <Globe size={16} />
                  <select
                    value={language}
                    onChange={(e) => handleLanguageChange(e.target.value as Language)}
                    className="bg-transparent text-white text-sm focus:outline-none"
                  >
                    <option value="en" className="text-black">English</option>
                    <option value="ta" className="text-black">தமிழ்</option>
                    <option value="te" className="text-black">తెలుగు</option>
                  </select>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:opacity-75">
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="h-96 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.isUser
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={translations[language].placeholder}
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <Button
                  onClick={handleSend}
                  className="!p-2"
                  disabled={!input.trim()}
                >
                  <Send size={20} />
                </Button>
                <Button
                  variant="outline"
                  className="!p-2"
                >
                  <Mic size={20} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}