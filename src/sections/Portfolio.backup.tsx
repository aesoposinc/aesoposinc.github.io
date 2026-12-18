import { useState } from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: 'E-커머스 플랫폼 구축',
      category: 'it',
      description: '대형 쇼핑몰 웹사이트 개발 및 운영 시스템 구축',
      tags: ['React', 'Node.js', 'AWS']
    },
    {
      title: '기업 디지털 전환 컨설팅',
      category: 'consulting',
      description: '중견 기업의 디지털 트랜스포메이션 전략 수립 및 실행',
      tags: ['전략', '프로세스 혁신', 'DX']
    },
    {
      title: '브랜드 캠페인 영상',
      category: 'video',
      description: '신제품 런칭을 위한 브랜드 스토리 영상 제작',
      tags: ['브랜딩', '영상 제작', 'SNS']
    },
    {
      title: '모바일 앱 개발',
      category: 'it',
      description: 'O2O 서비스 모바일 애플리케이션 개발',
      tags: ['React Native', 'iOS', 'Android']
    },
    {
      title: '마케팅 전략 수립',
      category: 'marketing',
      description: '스타트업 고객 획득 전략 및 그로스 해킹',
      tags: ['디지털 마케팅', '데이터 분석', 'Growth']
    },
    {
      title: '기업 홍보 영상',
      category: 'video',
      description: '상장 기업 IR 및 홍보 영상 제작',
      tags: ['IR', '기업 홍보', '프로덕션']
    }
  ];

  const filters = [
    { id: 'all', label: '전체' },
    { id: 'it', label: 'IT 서비스' },
    { id: 'consulting', label: '컨설팅' },
    { id: 'marketing', label: '마케팅' },
    { id: 'video', label: '영상 제작' }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">포트폴리오</h2>
        <p className="section-subtitle">Our Work</p>

        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="portfolio-card">
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
