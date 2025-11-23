import { Route, Routes } from 'react-router';
import { LayoutWrapper } from './components/layout/wrapper';
import { Admin } from './pages/Admin';
import { Create } from './pages/Create';
import { Details } from './pages/Details';
import { Overview } from './pages/Overview';

function App() {
  return (
    <LayoutWrapper>
      <title>yieldz.cc | We care about DeFi</title>
      <meta
        name="description"
        content="yieldz.cc provides the most secure, cheapest and most user friendly single sided staking solutions. Get more insights, statistics, and analytics, to optimize your project and community engagement."
      />
      <link rel="manifest" href="/favicon/site.webmanifest" />
      <link rel="shortcut icon" href="/favicon/favicon-32x32.png" />
      <link
        rel="icon"
        href="/favicon/favicon.ico"
        type="image/x-icon"
        sizes="16x16"
      />
      <link rel="icon" href="/favicon/favicon-32x32.png" />
      <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
      <Routes>
        <Route index element={<Overview />} />
        <Route path="create" element={<Create />} />
        <Route path="details/:address" element={<Details />} />
        <Route path="admin/:address" element={<Admin />} />
      </Routes>
    </LayoutWrapper>
  );
}

export default App;
