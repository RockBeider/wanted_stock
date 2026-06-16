import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';

// 임시 페이지 컴포넌트들 (라우팅 구성을 위해)
const Screening = () => <div><h2>스크리닝 페이지 (준비중)</h2></div>;
const Portfolio = () => <div><h2>포트폴리오 페이지 (준비중)</h2></div>;
const Pricing = () => <div><h2>멤버십 안내 페이지 (준비중)</h2></div>;

// React Query 클라이언트 인스턴스 생성
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5분
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* 전체 레이아웃 적용 */}
          <Route path="/" element={<Layout />}>
            {/* Dashboard를 기본 페이지로 설정 */}
            <Route index element={<Dashboard />} />
            <Route path="screening" element={<Screening />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="pricing" element={<Pricing />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
