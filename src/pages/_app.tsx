import Layout from '.';
import '../styles/global.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';

function App({ Component, pageProps, router }: AppProps) {
  const isLoginPage = router.pathname === '/login';
  const showSidebars = !isLoginPage;

  // Redirect to /home when the app starts
  useEffect(() => {
    if (router.pathname === '/') {
      router.replace('/home');
    }
  }, [router.pathname]);

  return (
    <Layout showSidebars={showSidebars}>
      <Component {...pageProps} />
    </Layout>
  );
}

export default App;
