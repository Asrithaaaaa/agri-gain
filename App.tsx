import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { Market } from './components/market';
import { LearningHub } from './components/learning-hub';
import { Weather } from './components/weather';
import { ChatAssistant } from './components/chat-assistant';
import { Footer } from './components/footer';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/market" element={<Market />} />
              <Route path="/learning-hub" element={<LearningHub />} />
              <Route path="/weather" element={<Weather />} />
            </Routes>
          </main>
          <ChatAssistant />
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;