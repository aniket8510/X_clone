import { Routes,Route, Navigate} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from './components/ProtectedRoute';
import AuthPage from './pages/AuthPage';
import OnboardingPage from "./pages/OnboardingPage";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";

function App() {
  return <AuthProvider>
    <Routes>
      <Route path='/auth' element = {<AuthPage/>}/> 
      <Route path='/onboarding' element = {<ProtectedRoute requireOnboarded={false}> <OnboardingPage/></ProtectedRoute>} /> 
      <Route path='/' element = {<ProtectedRoute><Layout> <HomePage/> </Layout></ProtectedRoute>}/> 
      <Route path='*' element = {<Navigate to="/" replace />} />
    </Routes>
  </AuthProvider>
};

export default App;
