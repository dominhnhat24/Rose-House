import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './components/Header';

const App = () => {
  const { pathname } = useLocation();
  //const { configDispatch } = useSettingsContext();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main style={{ minHeight: 'calc(100vh - 80px)' }}>
        <Outlet />
      </main>
    </>
  );
};




export default App
