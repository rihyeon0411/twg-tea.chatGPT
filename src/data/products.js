import signatureBlack from '../assets/signature-black-tea.jpg';
import signatureGreen from '../assets/signature-green-tea.jpg';
import signatureCream from '../assets/signature-cream-caramel.jpg';
import signatureChamomile from '../assets/signature-chamomile.jpg';
import giftGrand from '../assets/gift-grand-tea.jpg';
import giftAssorted from '../assets/gift-assorted.jpg';
import giftSet from '../assets/gift-set.jpg';
import giftDiscovery from '../assets/gift-discovery.jpg';

export const signatureProducts = [
  { name: '1837 블랙 티', price: '39,000원', english: 'Black Tea', detail: 'Exclusive Tea Blend · Berry, Malty', weight: '티백 (2.5g × 15EA)', image: signatureBlack, soldOut: true },
  { name: '실버문 티', price: '39,000원', english: 'Green Tea', detail: 'Exclusive Tea Blend · Berry', weight: '티백 (2.5g × 15EA)', image: signatureGreen, soldOut: true },
  { name: '크림 카라멜 티', price: '39,000원', english: 'Théine-Free Red Tea / Rooibos Decaffeinated Tea', detail: 'Herbal Tea · Caramel', weight: '티백 2.5g × 15개', image: signatureCream },
  { name: '카모마일', price: '39,000원', english: 'Others', detail: 'Herbal Tea · Floral', weight: '티백 (2.5g × 15EA)', image: signatureChamomile, soldOut: true },
];

export const giftProducts = [
  { name: '그랜드 티 테이스터 컬렉션', price: '76,000원', detail: 'TWG TEA의 다양한 시그니처 티를 경험하는 컬렉션', image: giftGrand, soldOut: true },
  { name: '바닐라 누아르 티 컬렉션 (티백 3종 세트)', price: '117,000원', detail: '엄선된 차를 담은 특별한 기프트 세트', image: giftAssorted },
  { name: '스페셜 기프트 세트 (소형 티 포함)', price: '134,000원', detail: '차와 티웨어를 함께 구성한 선물', image: giftSet },
  { name: '티 테이스팅 기프트 세트 (스페셜 포장)', price: '258,000원', detail: '다채로운 차를 한 번에 즐기는 기프트', image: giftDiscovery },
];
