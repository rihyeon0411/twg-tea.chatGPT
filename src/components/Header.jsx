import { Search, ShoppingCart, UserRound, Menu } from 'lucide-react';

export default function Header() {
  return <>
    <div className="notice-bar">신규회원 가입 시 적립금 3,000원 지급</div>
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="TWG TEA home"><span className="brand-seal">TWG</span></a>
      <nav className="main-nav" aria-label="주요 메뉴">
        <a href="#signature">티 컬렉션</a><a href="#gifts">기프트 세트</a><a href="#moment">티웨어</a><a href="#discovery">브랜드 스토리</a><a href="#footer">매장 안내</a>
      </nav>
      <div className="header-actions"><a className="login-link" href="#footer">로그인</a><button aria-label="마이페이지"><UserRound /></button><button aria-label="장바구니"><ShoppingCart /></button><button aria-label="검색"><Search /></button><button className="mobile-menu" aria-label="메뉴"><Menu /></button></div>
    </header>
  </>;
}
