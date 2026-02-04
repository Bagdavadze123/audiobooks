import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Categories from './pages/Categories';
import Story from './pages/Story';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';

function AppContent() {
  const audioPlayer = useAudioPlayer();

  return (
    <Layout audioPlayer={audioPlayer}>
      <Routes>
        <Route
          path="/"
          element={<Home onPlayStory={audioPlayer.playStory} />}
        />
        <Route
          path="/categories"
          element={<Categories />}
        />
        <Route
          path="/story/:id"
          element={
            <Story
              onPlayStory={audioPlayer.playStory}
              isPlaying={audioPlayer.isPlaying}
              currentStory={audioPlayer.currentStory}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
