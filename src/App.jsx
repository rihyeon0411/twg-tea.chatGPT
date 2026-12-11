import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import { signatureProducts, giftProducts } from './data/products.js';
import heroProduct from './assets/hero-product.jpg';
import icedTea from './assets/moment-iced-tea.jpg';
import discoveryProducts from './assets/discovery-products.jpg';

const moments = [
  ['01', '과일 향이 가득한 오후', '베리의 향긋함 · 1837 블랙 티'],
  ['02', '달콤하게 쉬어가는 저녁', '카모마일 블렌드 · 편안한 티타임'],
  ['03', '꽃향기에 머무는 순간', '플로럴 블렌드 · 가벼운 여유'],
];

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { nodes.forEach(n => n.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Hero() {
  const [slide, setSlide] = useState(1);
  return <section className="hero reveal" id="top">
    <div className="hero-copy"><p className="eyebrow">THE FINEST TEAS OF THE WORLD</p><h1>A little pause,<br />a world of tea.</h1><h2>한 잔의 차로 만나는, 나만의 여유</h2><p className="hero-description">섬세한 향과 깊은 풍미,<br />TWG TEA와 함께 일상의 작은 쉼을 발견하세요.</p><a className="light-button" href="#signature">티 컬렉션 만나보기 <ArrowRight size={13}/></a><div className="hero-meta"><span>0{slide} / 03</span><span>SIGNATURE MOMENTS</span></div>
    </div>
    <div className="hero-visual" style={{ backgroundImage: `url(${heroProduct})` }} aria-label="TWG 시그니처 차와 티컵" role="img" />
    <div className="hero-dots"><button onClick={() => setSlide(1)} aria-label="첫 번째 슬라이드" className={slide === 1 ? 'active' : ''}/><button onClick={() => setSlide(2)} aria-label="두 번째 슬라이드" className={slide === 2 ? 'active' : ''}/><button onClick={() => setSlide(3)} aria-label="세 번째 슬라이드" className={slide === 3 ? 'active' : ''}/></div>
  </section>;
}

function Signature() {
  const [active, setActive] = useState('베스트 티백');
  return <section className="section signature reveal" id="signature"><div className="container">
    <SectionHeading eyebrow="THE SIGNATURE COLLECTION" title="당신의 첫 TWG, 시그니처 티" description="향과 맛을 비교하며 나에게 맞는 한 잔을 찾아보세요." />
    <div className="category-row"><div className="category-tabs">{['베스트 티백', '베스트 잎차', '디카페인 티'].map(tab => <button key={tab} onClick={() => setActive(tab)} className={active === tab ? 'selected' : ''}>{tab}</button>)}</div><div className="category-sub">잎차　 허브 & 루이보스</div></div>
    <div className="product-grid signature-grid">{signatureProducts.map(p => <ProductCard key={p.name} product={p}/>)}</div>
  </div></section>;
}

function TeaMoment() {
  return <section className="moment-section reveal" id="moment"><div className="moment-image"><img src={icedTea} alt="얼음이 담긴 TWG 아이스티" loading="lazy"/><a href="#discovery" className="dark-button mobile-image-button">더 알아보기</a></div><div className="moment-copy"><p className="eyebrow">FIND YOUR TEA MOMENT</p><h2>오늘의 기분에,<br/>어떤 차가 어울릴까요?</h2><p className="moment-description">익숙한 일상에서 시작하는 새로운 발견.<br/>원하는 향과 순간으로 차를 골라보세요.</p><div className="moment-list">{moments.map(([num, title, desc]) => <a href="#signature" key={num}><span>{num}</span><span><b>{title}</b><small>{desc}</small></span><i>↗</i></a>)}</div></div></section>;
}

function Gifts() {
  return <section className="section gifts reveal" id="gifts"><div className="container"><SectionHeading eyebrow="THE ART OF GIVING" title="마음을 전하는 가장 향기로운 방법" description="다양한 향과 아름다운 패키지로 완성하는 특별한 선물." link="선물 컬렉션 보기"/><div className="product-grid gift-grid">{giftProducts.map(p => <ProductCard key={p.name} product={p}/>)}</div><div className="gift-footnote"><span>FOR EVERY OCCASION</span><p>감사의 마음부터 소중한 기념일까지, 향기가 가득한 선물</p></div></div></section>;
}

function Discovery() {
  return <section className="discovery reveal" id="discovery"><div className="discovery-copy"><p className="eyebrow">A WORLD OF DISCOVERY</p><h2>Every tea<br/>tells a story.</h2><h3>찻잎에서 시작되는 무한한 취향의 여정</h3><p>클래식한 블렌드부터 새로운 티 컬렉션까지,<br/>TWG TEA가 펼치는 다채로운 차의 세계를 만나보세요.</p><a className="light-button" href="#footer">TWG 스토리 살펴보기 <ArrowRight size={13}/></a></div><div className="discovery-image"><img src={discoveryProducts} alt="다양한 컬러의 TWG 차 컬렉션" loading="lazy"/></div></section>;
}

function Footer() {
  return <footer className="footer" id="footer"><div className="footer-top"><div className="footer-brand"><div className="footer-logo">TWG TEA</div><p className="footer-tagline">THE FINEST TEAS OF THE WORLD</p><p>차 한 잔이 만드는 일상의 여유</p></div><div className="footer-column"><h3>BOUTIQUES</h3><a href="#footer">공항부티크</a><a href="#footer">백화점 매장</a><a href="#footer">티 살롱</a><a href="#footer">티 바 및 티룸</a></div><div className="footer-column"><h3>BANK INFORMATION</h3><p>우리 1005-001-942325</p><p>국민 074601-04-67897</p><p>하나 223-910073-87104</p><p>농협 317-005-2439-41</p></div><div className="footer-customer"><h3>CUSTOMER CARE</h3><strong>02-536-7300</strong><p>평일 09:30-18:00<br/>점심 12:30-13:30 · 주말 및 공휴일 휴무</p><a href="mailto:twgtea@narafnb.com">twgtea@narafnb.com</a></div></div><div className="footer-bottom"><div><nav><a href="#footer">이용안내</a><a href="#footer">이용약관</a><a href="#footer">개인정보처리방침</a></nav><p>상호: (주)나라에프앤비　 대표자: 이재원　 사업자등록번호 107-87-05496<br/>서울특별시 강남구 테헤란로 17길 9 · 고객센터 02-536-7300</p><small>Copyright © TWG TEA 한국 공식몰. All Rights Reserved.</small></div><span className="language">KOREA / 한국어</span></div></footer>;
}

export default function App() {
  useReveal();
  return <><Header/><main><Hero/><Signature/><TeaMoment/><Gifts/><Discovery/></main><Footer/></>;
}
