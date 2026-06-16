import { useQuery } from '@tanstack/react-query';
import { supabase } from '../api/supabaseClient';

// 전체 주식 목록과 함께 각각의 인사이트, 근거 데이터를 조인하여 가져옵니다.
const fetchStocksWithInsights = async () => {
  const { data, error } = await supabase
    .from('stocks')
    .select(`
      *,
      insights:stock_insights(id, importance, text),
      basisData:stock_basis_data(label, value)
    `)
    .order('id', { ascending: true });

  if (error) {
    console.error('Supabase fetch error:', error);
    throw new Error('주식 데이터를 불러오는데 실패했습니다.');
  }

  // 데이터 가공: boolean 및 기타 타입들을 클라이언트 모델에 맞춤
  return data.map(stock => ({
    ...stock,
    price: Number(stock.price),
    change: stock.change_pct,
    isUp: stock.is_up,
    marketCap: stock.market_cap,
    // Supabase에서 join된 배열 데이터
    insights: stock.insights || [],
    basisData: stock.basisData || []
  }));
};

export const useStocks = () => {
  return useQuery({
    queryKey: ['stocks'],
    queryFn: fetchStocksWithInsights,
    staleTime: 1000 * 60 * 5, // 5분
    // Supabase URL이 세팅되지 않은 임시 환경일 때 쿼리 실행을 막거나 에러를 처리할 수 있습니다.
    enabled: !!import.meta.env.VITE_SUPABASE_URL,
  });
};
