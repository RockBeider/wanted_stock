import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Dashboard.module.scss';
import StockDetailModal from '../components/common/StockDetailModal';
import { useStocks } from '../hooks/useStocks';

// 임시 유저 상태 (실제 환경에서는 Context API 또는 전역 상태 관리 사용)
const MOCK_USER = {
  membership: 'Free', // 'Free' | 'Standard' | 'Premium'
  name: '사용자',
};

// 임시 추천 주식 데이터 (인사이트 정보 추가)
const MOCK_RECOMMENDATIONS = [
  { 
    id: 1, 
    name: '삼성전자', 
    code: '005930', 
    price: 85000, 
    change: '+1.2%', 
    isUp: true,
    summary: '주가가 최대 5.2% 급등했어요.',
    marketCap: '507조',
    per: '15.2',
    volume: '15,200,341',
    week52Low: 68000,
    week52High: 88000,
    insights: [
      { id: 'i1', importance: 'high', text: 'HBM 공급 가시화 및 반도체 업황 턴어라운드 기대감으로 외국인 매수세가 강하게 유입되고 있어요.' },
      { id: 'i2', importance: 'medium', text: '1분기 잠정 실적이 시장 컨센서스를 대폭 상회하는 어닝 서프라이즈를 기록했어요.' },
      { id: 'i3', importance: 'low', text: '온디바이스 AI 시장 확대에 따른 모바일 및 가전 부문을 기대합니다.' }
    ],
    basisData: [
      { label: '외국인 순매수', value: '5거래일 연속' },
      { label: '예상 PER', value: '15.2배 (업종평균 대비 저평가)' },
      { label: 'ROE', value: '11.5% (상향조정)' }
    ]
  },
  { 
    id: 2, 
    name: 'SK하이닉스', 
    code: '000660', 
    price: 162000, 
    change: '+2.5%', 
    isUp: true,
    summary: '외국인 순매수에 힘입어 52주 신고가를 경신했어요.',
    marketCap: '117조',
    per: '- (적자지속)',
    volume: '4,520,111',
    week52Low: 85000,
    week52High: 170000,
    insights: [
      { id: 'i1', importance: 'high', text: '엔비디아 HBM 독점 공급 체제 유지 및 차세대 HBM3E 양산 기대감이 주가를 견인하고 있어요.' }
    ],
    basisData: [
      { label: '영업이익 추정치', value: '+24.5% (최근 1개월 상향)' },
      { label: '외국인 보유 비중', value: '54.2% (연중 최고치)' }
    ]
  },
  { id: 3, name: '현대차', code: '005380', price: 235000, change: '-0.5%', isUp: false, summary: '보합권에서 등락을 거듭하고 있어요.', insights: [], basisData: [] },
  { id: 4, name: '기아', code: '000270', price: 112000, change: '+0.8%', isUp: true, summary: '소폭 상승 흐름을 보이고 있어요.', insights: [], basisData: [] },
  { id: 5, name: 'NAVER', code: '035420', price: 195000, change: '-1.1%', isUp: false, summary: '조정 구간에 진입했어요.', insights: [], basisData: [] },
];

const Dashboard = () => {
  const { membership, name } = MOCK_USER;
  const [selectedStock, setSelectedStock] = useState(null);

  // Supabase 데이터 페칭
  const { data: dbStocks, isLoading, isError } = useStocks();

  // Supabase 연동 전이거나 에러 발생 시 기존 MOCK 데이터를 폴백으로 사용
  const targetStocks = (dbStocks && dbStocks.length > 0) ? dbStocks : MOCK_RECOMMENDATIONS;

  // 멤버십에 따른 조건부 데이터 슬라이싱
  const displayLimit = membership === 'Free' ? 3 : targetStocks.length;
  const displayStocks = targetStocks.slice(0, displayLimit);

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
  };

  const closeDetailModal = () => {
    setSelectedStock(null);
  };

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>안녕하세요, {name}님</h1>
        <p>현재 멤버십 등급: <strong>{membership}</strong></p>
      </header>

      <section className={styles.section} aria-labelledby="recommended-stocks-title">
        <h2 id="recommended-stocks-title">오늘의 퀀트 추천 주식</h2>
        
        <ul className={styles.stockList} aria-label="추천 주식 목록">
          {displayStocks.map((stock) => (
            <li 
              key={stock.id} 
              className={styles.stockItem}
              onClick={() => handleStockClick(stock)}
              role="button"
              tabIndex={0}
              aria-label={`${stock.name} 상세 정보 보기`}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.stockInfo}>
                <span className={styles.stockName}>{stock.name}</span>
                <span className={styles.stockCode}>{stock.code}</span>
              </div>
              <div className={styles.stockPrice}>
                <div className={styles.price}>{stock.price.toLocaleString()}원</div>
                <div className={`${styles.change} ${stock.isUp ? styles.up : styles.down}`}>
                  {stock.change}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {membership === 'Free' && (
          <div className={styles.upgradeMessage} role="alert" aria-live="polite">
            <p>
              더 많은 추천 종목을 확인하시려면 멤버십을 업그레이드 해주세요.
              <Link to="/pricing">멤버십 안내</Link>
            </p>
          </div>
        )}
      </section>

      {/* 모달 렌더링 */}
      {selectedStock && (
        <StockDetailModal 
          stock={selectedStock} 
          onClose={closeDetailModal} 
        />
      )}
    </div>
  );
};

export default Dashboard;
