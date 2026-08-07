import { BrowserRouter } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import BottomNavigation from './components/layout/BottomNavigation.jsx';
import PageContainer from './components/layout/PageContainer.jsx';
import AppRoutes from './routes/AppRoutes.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <PageContainer>
        <AppRoutes />
      </PageContainer>
      <BottomNavigation />
    </BrowserRouter>
  );
}