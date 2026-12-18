import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="title-line">혁신을 이야기하다</span>
          <span className="title-highlight">AESOPOS</span>
        </h1>
        <p className="hero-subtitle">
          IT 서비스, 경영 컨설팅, 마케팅, 광고영상 제작까지
          <br />
          비즈니스의 모든 순간을 함께합니다
        </p>
        <div className="hero-buttons">
          <button
            className="btn btn-primary"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            서비스 보기
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            문의하기
          </button>
        </div>
      </div>
      <div className="hero-background">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
    </section>
  );
};

export default Hero;
