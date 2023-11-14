import Layout from '.';
import '../styles/global.css'
import type { AppProps } from 'next/app'

function App({ Component, pageProps, router }: AppProps) {

  const isLoginPage = router.pathname === '/login';
  const isSignupPage = router.pathname === '/contactus';
  const showSidebars = !(isLoginPage || isSignupPage);

  return (
    <Layout showSidebars={showSidebars}>
      <Component {...pageProps} />
    </Layout>
  );
}

export default App;