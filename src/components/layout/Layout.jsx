import { Outlet, Link } from 'react-router-dom';
import styles from './Layout.module.scss';

const Layout = () => {
  return (
    <div className={styles.layout}>
      {/* GNB (Global Navigation Bar) */}
      <header className={styles.header} role="banner">
        <nav className={styles.nav} aria-label="메인 네비게이션">
          <Link to="/" className={styles.logo} aria-label="홈으로 이동">
            QuantScreen
          </Link>
          <ul className={styles.menu}>
            <li><Link to="/">대시보드</Link></li>
            <li><Link to="/screening">스크리닝</Link></li>
            <li><Link to="/portfolio">포트폴리오</Link></li>
          </ul>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className={styles.main} role="main">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className={styles.footer} role="contentinfo">
        <div className={styles.disclaimer} aria-label="면책 조항">
          <p>
            본 서비스의 모든 정보는 계량화된 데이터에 기반한 투자 참고용 스크리닝 결과이며, 
            투자 결과에 대한 법적 책임을 지지 않습니다.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
