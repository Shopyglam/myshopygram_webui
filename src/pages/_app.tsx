import Layout from '.';
import '../styles/global.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { HOME } from '../core/routes'

function App({ Component, pageProps, router }: AppProps) {
  const isLoginPage = router.pathname === '/login';
  const showSidebars = !isLoginPage;

  // Redirect to /home when the app starts
  useEffect(() => {
    if (router.pathname === '/') {
      router.replace(HOME);
    }
  }, [router.pathname]);

  return (
    <Layout showSidebars={showSidebars}>
      <Component {...pageProps} />
    </Layout>
  );
}

export default App;
