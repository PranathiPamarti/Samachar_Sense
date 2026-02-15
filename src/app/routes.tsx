import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { NewsDetail } from './pages/NewsDetail';
import { Profile } from './pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/news/:id',
    Component: NewsDetail,
  },
  {
    path: '/profile',
    Component: Profile,
  },
  {
    path: '*',
    Component: () => (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-gray-600 mb-4">Page not found</p>
          <a href="/" className="text-blue-600 hover:underline">Go Home</a>
        </div>
      </div>
    ),
  },
]);
