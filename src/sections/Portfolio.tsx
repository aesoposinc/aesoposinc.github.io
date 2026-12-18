import { useState } from 'react';
import ProjectModal from '../components/ProjectModal';
import './Portfolio.css';

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  client: string;
  duration: string;
  results: string[];
  detailedDescription: string;
}

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'E-커머스 플랫폼 구축',
      category: 'it',
      description: '대형 쇼핑몰 웹사이트 개발 및 운영 시스템 구축',
      tags: ['React', 'Node.js', 'AWS'],
      image: '🛒',
      client: '대형 유통 기업 A사',
      duration: '2024.03 - 2024.09 (6개월)',
      results: [
        '월 거래액 150% 증가',
        '페이지 로딩 속도 40% 개선',
        '모바일 전환율 25% 향상'
      ],
      detailedDescription: '대규모 트래픽을 처리할 수 있는 확장 가능한 E-커머스 플랫폼을 구축했습니다. 마이크로서비스 아키텍처를 도입하여 유연성과 확장성을 확보하였으며, AWS 클라우드 인프라를 활용하여 안정적인 서비스를 제공합니다.'
    },
    {
      title: '기업 디지털 전환 컨설팅',
      category: 'consulting',
      description: '중견 기업의 디지털 트랜스포메이션 전략 수립 및 실행',
      tags: ['전략', '프로세스 혁신', 'DX'],
      image: '💼',
      client: '제조업 B사',
      duration: '2024.01 - 2024.06 (6개월)',
      results: [
        '업무 프로세스 효율 35% 개선',
        '종이 문서 90% 감소',
        '의사결정 속도 50% 향상'
      ],
      detailedDescription: '전통적인 제조업체의 디지털 전환을 성공적으로 이끌었습니다. 현황 분석부터 전략 수립, 실행 계획까지 전 과정을 컨설팅하였으며, 임직원 교육과 변화 관리를 통해 안정적인 전환을 달성했습니다.'
    },
    {
      title: '브랜드 캠페인 영상',
      category: 'video',
      description: '신제품 런칭을 위한 브랜드 스토리 영상 제작',
      tags: ['브랜딩', '영상 제작', 'SNS'],
      image: '🎬',
      client: '뷰티 브랜드 C사',
      duration: '2024.05 - 2024.07 (3개월)',
      results: [
        'YouTube 조회수 500만 달성',
        '브랜드 인지도 70% 상승',
        'SNS 참여율 200% 증가'
      ],
      detailedDescription: '감성적인 스토리텔링과 비주얼로 브랜드의 가치를 효과적으로 전달하는 영상 캠페인을 제작했습니다. 기획부터 촬영, 편집, 배포까지 전 과정을 관리하며 SNS 최적화 콘텐츠를 제공했습니다.'
    },
    {
      title: '모바일 앱 개발',
      category: 'it',
      description: 'O2O 서비스 모바일 애플리케이션 개발',
      tags: ['React Native', 'iOS', 'Android'],
      image: '📱',
      client: '스타트업 D사',
      duration: '2023.11 - 2024.04 (6개월)',
      results: [
        '앱 다운로드 10만 돌파',
        '일 활성 사용자 2만명',
        '앱스토어 평점 4.8점'
      ],
      detailedDescription: 'React Native를 활용한 크로스 플랫폼 모바일 앱을 개발했습니다. 직관적인 UX/UI 디자인과 원활한 사용자 경험을 제공하며, 실시간 위치 기반 서비스와 결제 시스템을 안정적으로 구현했습니다.'
    },
    {
      title: '마케팅 전략 수립',
      category: 'marketing',
      description: '스타트업 고객 획득 전략 및 그로스 해킹',
      tags: ['디지털 마케팅', '데이터 분석', 'Growth'],
      image: '📊',
      client: 'SaaS 스타트업 E사',
      duration: '2024.02 - 2024.08 (7개월)',
      results: [
        'MRR 300% 성장',
        'CAC 45% 감소',
        '고객 생애 가치 2배 증가'
      ],
      detailedDescription: '데이터 기반의 성장 전략을 수립하고 실행했습니다. A/B 테스트, 퍼널 최적화, 콘텐츠 마케팅을 통해 지속 가능한 성장 동력을 확보했으며, 마케팅 자동화 시스템을 구축하여 효율을 극대화했습니다.'
    },
    {
      title: '기업 홍보 영상',
      category: 'video',
      description: '상장 기업 IR 및 홍보 영상 제작',
      tags: ['IR', '기업 홍보', '프로덕션'],
      image: '🎥',
      client: '상장 기업 F사',
      duration: '2024.04 - 2024.06 (3개월)',
      results: [
        'IR 미팅 성공률 85%',
        '투자 유치 200억원',
        '기업 이미지 개선도 92%'
      ],
      detailedDescription: '기업의 비전과 성과를 효과적으로 전달하는 전문 IR 영상을 제작했습니다. 인터뷰, 인포그래픽, 3D 애니메이션 등 다양한 기법을 활용하여 투자자들에게 강한 인상을 남겼습니다.'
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

  const openModal = (project: Project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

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
            <div
              key={index}
              className="portfolio-card"
              onClick={() => openModal(project)}
            >
              <div className="portfolio-card-image">
                <span className="portfolio-icon">{project.image}</span>
              </div>
              <div className="portfolio-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="view-more">자세히 보기 →</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={closeModal}
        project={selectedProject}
      />
    </section>
  );
};

export default Portfolio;
