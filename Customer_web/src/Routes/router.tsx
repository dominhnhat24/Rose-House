import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App đóng vai trò là Layout chứa Header và Outlet
    children: [
      { 
        path: '', 
        element: <Home /> // Khi vào '/' sẽ hiện trang Home
      },
      // Các trang khác bạn sẽ thêm vào đây sau
    ],
  },
]);