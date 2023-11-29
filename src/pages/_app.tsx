import Layout from '.';
import '../styles/global.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { HOME } from '../core/routes'
import theme from '../styles/theme';
import { ThemeProvider } from '@mui/material/styles';
import Head from 'next/head';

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
    <>
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
        />
      </Head>
      <ThemeProvider theme={theme}>
        <Layout showSidebars={showSidebars}>
          <Component {...pageProps} />
        </Layout>
      </ThemeProvider>
    </>
  );
}

export default App;
