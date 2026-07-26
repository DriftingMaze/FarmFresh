import { BrowserRouter } from 'react-router-dom';
import { NavigationBar } from './components/NavigationBar.jsx';
import { AppRouter } from './components/AppRouter.jsx';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <AppRouter />
    </BrowserRouter>
  );
}

export default App;
