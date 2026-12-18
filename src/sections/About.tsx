import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">회사소개</h2>
        <p className="section-subtitle">AESOPOS Inc.</p>

        <div className="about-content">
          <div className="about-text">
            <h3>주식회사 이솝이야기</h3>
            <p>
              주식회사 이솝이야기는 다양한 산업 분야에서 축적된 경험과 전문성을 바탕으로
              고객의 비즈니스 성장을 돕는 종합 컨설팅 및 IT 서비스 기업입니다.
            </p>
            <p>
              경영 컨설팅, 마케팅 컨설팅, 광고영상 제작으로 시작하여
              현재는 <strong>IT 서비스를 중심</strong>으로 한 혁신적인 솔루션을 제공하며
              디지털 시대를 선도하고 있습니다.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>초기</h4>
                <p>경영 컨설팅 서비스 시작</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>확장기</h4>
                <p>마케팅 컨설팅 및 광고영상 제작 사업 확대</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h4>현재</h4>
                <p>IT 서비스를 중심으로 한 디지털 혁신 선도</p>
              </div>
            </div>
          </div>
        </div>

        <div className="values">
          <div className="value-card">
            <div className="value-icon">🎯</div>
            <h4>혁신</h4>
            <p>끊임없는 도전과 혁신으로 새로운 가치를 창출합니다</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h4>신뢰</h4>
            <p>고객과의 신뢰를 최우선으로 생각합니다</p>
          </div>

          <div className="value-card">
            <div className="value-icon">💡</div>
            <h4>전문성</h4>
            <p>각 분야 전문가들의 깊이 있는 노하우를 제공합니다</p>
          </div>

          <div className="value-card">
            <div className="value-icon">🚀</div>
            <h4>성장</h4>
            <p>고객의 성장이 곧 우리의 성장입니다</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
