import { lazy, Suspense } from "react";
import { AuthProvider } from "./contexts/AuthContext";
import { VideoProvider } from "./contexts/VideoContext";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import Header from "./components/Common/Header";
import Footer from "./components/Common/Footer";

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const VideoDetails = lazy(() => import('./pages/VideoDetails'));
const Watchlist = lazy(() => import('./pages/Watchlist'));
const Profile = lazy(() => import('./pages/Profile'));


function App() {
  return (
    <AuthProvider>
      <VideoProvider>
        <BrowserRouter>
          <Suspense fallback={<div className="p-20 text-center text-white">Loading ...</div>}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/" element={<ProtectedRoute> <Home /> </ProtectedRoute>} />
              <Route path="/video/:id" element={<ProtectedRoute> <VideoDetails /> </ProtectedRoute>} />
              <Route path="/watchlist" element={<ProtectedRoute> <Watchlist /> </ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute> <Profile /> </ProtectedRoute>} />
            </Routes>
          </Suspense>
          <Header />
          <Footer />
        </BrowserRouter>
      </VideoProvider>
    </AuthProvider>
  );
}

export default App;