import { RouterProvider } from 'react-router-dom';
import Router from '@/app/router/Router';
import '@/app/styles/global.css';

const App = () => {
  return <RouterProvider router={Router} />;
};

export default App;
