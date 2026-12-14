import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '@/app/AppLayout';
import { PATHS } from '@/app/router/path-config';
import HomePage from '@/pages/HomePage';

const Router = createBrowserRouter([
  {
    path: PATHS.HOME,
    element: <AppLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
]);

export default Router;
