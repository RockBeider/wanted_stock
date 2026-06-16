import { useEffect, useRef, useState } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { X, BotMessageSquare, ExternalLink } from 'lucide-react';
import styles from './StockDetailModal.module.scss';

// 가상의 차트 데이터 생성 함수 (기간별 다른 데이터 반환)
const generateMockChartData = (basePrice, range) => {
  const dataPoints = { '1일': 24, '1주': 7, '3달': 90, '1년': 365 }[range] || 20;
  const volatility = { '1일': 0.02, '1주': 0.05, '3달': 0.15, '1년': 0.3 }[range] || 0.05;
  
  return Array.from({ length: dataPoints }).map((_, i) => ({
    time: i,
    price: basePrice * (1 + (Math.random() - 0.4) * volatility)
  }));
};

const StockDetailModal = ({ stock, onClose }) => {
  const modalRef = useRef(null);
  const [timeRange, setTimeRange] = useState('1주');
  const TIME_FILTERS = ['1일', '1주', '3달', '1년'];

  // 배경 클릭 시 모달 닫기
  const handleOverlayClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  // 모달 오픈 시 body 스크롤 방지
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!stock) return null;

  const chartData = generateMockChartData(stock.price, timeRange);
  const hasInsights = stock.insights && stock.insights.length > 0;

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modalContent} ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.titleArea}>
            <h2 id="modal-title">{stock.name}</h2>
            <span className={styles.code}>{stock.code}</span>
            <span className={styles.badge}>KRX</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="모달 닫기">
            <X size={20} />
          </button>
        </div>

        {/* Price Section */}
        <div className={styles.priceSection}>
          <div className={styles.currentPrice}>
            {stock.price.toLocaleString()}원
            <span className={`${styles.changeInfo} ${stock.isUp ? styles.up : styles.down}`}>
              {stock.change}
            </span>
          </div>
        </div>

        {/* Insights Section (The core feature requested) */}
        {hasInsights && (
          <div className={styles.insightSection}>
            <div className={styles.insightHeader}>
              <h3>무슨 일이 있었나요?</h3>
              <p>{stock.summary}</p>
            </div>
            
            <div className={styles.cardsWrapper} aria-label="추천 이유 카드 목록">
              {stock.insights.map((insight, idx) => (
                <div key={insight.id} className={styles.insightCard}>
                  <div className={styles.cardTop}>
                    <span className={styles.badge}>
                      {insight.importance === 'high' ? '중요도 높음' : '중요도 보통'}
                    </span>
                    <span className={styles.counter}>{idx + 1} / {stock.insights.length}</span>
                  </div>
                  <div className={styles.cardBody}>
                    {insight.text}
                  </div>
                </div>
              ))}
            </div>

            {stock.basisData && stock.basisData.length > 0 && (
              <div className={styles.basisDataBox}>
                <div className={styles.basisHeader}>
                  <ExternalLink size={16} />
                  <span>추천 근거 지표</span>
                </div>
                <ul className={styles.basisList}>
                  {stock.basisData.map((data, idx) => (
                    <li key={idx} className={styles.basisItem}>
                      <span className={styles.basisLabel}>{data.label}</span>
                      <span className={styles.basisValue}>{data.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Chart Section */}
        <div className={styles.chartSection} aria-label={`${stock.name} 주가 차트`}>
          <div className={styles.chartFilters} role="tablist">
            {TIME_FILTERS.map(filter => (
              <button
                key={filter}
                role="tab"
                aria-selected={timeRange === filter}
                className={`${styles.filterBtn} ${timeRange === filter ? styles.active : ''}`}
                onClick={() => setTimeRange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <YAxis domain={['auto', 'auto']} hide />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke={stock.isUp ? '#10b981' : '#ef4444'} 
                strokeWidth={2} 
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
          </div>
        </div>

        {/* Info Grid Section */}
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.label}>시가총액</span>
            <span className={styles.value}>{stock.marketCap || '-'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>PER</span>
            <span className={styles.value}>{stock.per || '-'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>거래량</span>
            <span className={styles.value}>{stock.volume || '-'}</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>52주 변동률</span>
            <span className={styles.value}>{stock.isUp ? '▲' : '▼'} 9.4%</span>
          </div>
        </div>

        {/* Action Section */}
        <div className={styles.actionSection}>
          <button className={styles.primaryBtn}>
            포트폴리오 추가
          </button>
          <button className={styles.secondaryBtn}>
            관심종목 제거
          </button>
        </div>

      </div>
    </div>
  );
};

export default StockDetailModal;
