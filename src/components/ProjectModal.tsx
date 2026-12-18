import Modal from './Modal';
import './ProjectModal.css';

interface Project {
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

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const ProjectModal = ({ isOpen, onClose, project }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="modal-header">
        <span className="modal-icon">{project.image}</span>
        <h2>{project.title}</h2>
      </div>

      <div className="modal-body">
        <div className="modal-section">
          <h3>프로젝트 개요</h3>
          <div className="project-info">
            <div className="info-item">
              <strong>클라이언트:</strong>
              <span>{project.client}</span>
            </div>
            <div className="info-item">
              <strong>기간:</strong>
              <span>{project.duration}</span>
            </div>
          </div>
        </div>

        <div className="modal-section">
          <h3>프로젝트 설명</h3>
          <p>{project.detailedDescription}</p>
        </div>

        <div className="modal-section">
          <h3>주요 성과</h3>
          <ul className="results-list">
            {project.results.map((result, idx) => (
              <li key={idx}>✓ {result}</li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h3>기술 스택</h3>
          <div className="tags">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ProjectModal;
