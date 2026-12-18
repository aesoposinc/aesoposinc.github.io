import { useState } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>AESOPOS</h1>
          <span className="tagline">주식회사 이솝이야기</span>
        </div>

        <button
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="메뉴 토글"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><button onClick={() => scrollToSection('home')}>홈</button></li>
            <li><button onClick={() => scrollToSection('about')}>회사소개</button></li>
            <li><button onClick={() => scrollToSection('services')}>서비스</button></li>
            <li><button onClick={() => scrollToSection('portfolio')}>포트폴리오</button></li>
            <li><button onClick={() => scrollToSection('contact')}>문의하기</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
