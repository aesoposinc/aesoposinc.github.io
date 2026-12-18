import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>주식회사 이솝이야기</h3>
          <p>AESOPOS Inc.</p>
          <p className="footer-tagline">혁신적인 IT 솔루션과 컨설팅 서비스</p>
        </div>

        <div className="footer-section">
          <h4>서비스</h4>
          <ul>
            <li>IT 서비스</li>
            <li>경영 컨설팅</li>
            <li>마케팅 컨설팅</li>
            <li>광고영상 제작</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>문의</h4>
          <ul>
            <li>Email: contact@aesopos.com</li>
            <li>Tel: 02-XXXX-XXXX</li>
            <li>Fax: 02-XXXX-XXXX</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>주소</h4>
          <p>서울특별시 강남구</p>
          <p>테헤란로 XXX</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 AESOPOS Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
