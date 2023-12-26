import Layout from '.';
import '../styles/global.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';
import { HOME } from '../core/routes'
import theme from '../styles/theme';
import { ThemeProvider } from '@mui/material/styles';
import favicon from '../public/icons/favicon.png'
import { APP_TITLE, APP_FONT } from '../core/constant';
import Head from 'next/head';
import { FONT_FAMILY, FONT_COLOR } from '../core/constant';
import { Provider } from "react-redux";
import { store } from "../redux/store";

// export  function generateMetadata(){
//   return {
//       title: 'Title'
//   }
// }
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
       {/* <AuthProvider>
      <Router>
        <Switch>
          <Route path="/login" exact component={Login} />
          <Route path="/home" exact component={Home} />
        </Switch>
      </Router>
    </AuthProvider> */}
      <Head>
        <title>{APP_TITLE}</title>
        <link
          rel="stylesheet"
          href={APP_FONT}
        />
        <link rel="icon" href={favicon.src} />
      </Head>
      <ThemeProvider theme={theme}>
        <Provider store={store}>
          <Layout showSidebars={showSidebars}>
            <Component {...pageProps} />
          </Layout>
        </Provider>
      </ThemeProvider>
      <style jsx global>{`
        body {
          font-family: ${FONT_FAMILY};
          color : ${FONT_COLOR};
        }
      `}</style>
    </>
  );
}

export default App;
