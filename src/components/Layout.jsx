import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import useInteractions from '../hooks/useInteractions';
import { routes } from '../routes';

export default function Layout() {
  const { pathname, hash } = useLocation();

  // Scroll to top (or to the #hash target) on page change, and update the page title
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
    const route = routes.find((r) => r.path === pathname) || routes[0];
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
  }, [pathname, hash]);

  useInteractions(pathname);

  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}
