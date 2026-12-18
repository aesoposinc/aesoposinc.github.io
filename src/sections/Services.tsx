import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'IT 서비스',
      icon: '💻',
      description: '웹/앱 개발, 시스템 구축, 클라우드 솔루션 등 다양한 IT 서비스를 제공합니다.',
      features: [
        '웹사이트 및 웹 애플리케이션 개발',
        '모바일 앱 개발 (iOS/Android)',
        '클라우드 인프라 구축 및 관리',
        '시스템 통합 및 자동화'
      ],
      primary: true
    },
    {
      title: '경영 컨설팅',
      icon: '📊',
      description: '기업의 성장 전략 수립부터 실행까지 전문적인 컨설팅을 제공합니다.',
      features: [
        '경영 전략 수립 및 실행 지원',
        '프로세스 혁신 및 효율화',
        '조직 진단 및 개편',
        '성과 관리 체계 구축'
      ],
      primary: false
    },
    {
      title: '마케팅 컨설팅',
      icon: '📈',
      description: '데이터 기반의 마케팅 전략으로 브랜드 가치를 극대화합니다.',
      features: [
        '디지털 마케팅 전략 수립',
        '브랜딩 및 포지셔닝',
        '고객 분석 및 타겟팅',
        '성과 측정 및 최적화'
      ],
      primary: false
    },
    {
      title: '광고영상 제작',
      icon: '🎬',
      description: '창의적이고 효과적인 광고영상으로 메시지를 전달합니다.',
      features: [
        '기업 홍보 영상',
        '제품/서비스 소개 영상',
        '브랜드 스토리 영상',
        '소셜미디어 콘텐츠 제작'
      ],
      primary: false
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">서비스</h2>
        <p className="section-subtitle">Our Services</p>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card ${service.primary ? 'primary' : ''}`}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              {service.primary && <span className="badge">주력 사업</span>}
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="checkmark">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
