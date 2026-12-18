# 재사용 가능한 컴포넌트

## Modal 컴포넌트

기본 모달 컴포넌트입니다. 다른 페이지에서 재사용할 수 있습니다.

### 사용 방법

```tsx
import { useState } from 'react';
import Modal from './components/Modal';

const MyComponent = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>모달 열기</button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="modal-header">
          <h2>제목</h2>
        </div>
        <div className="modal-body">
          <p>모달 내용</p>
        </div>
      </Modal>
    </>
  );
};
```

### 기능
- ESC 키로 닫기
- 배경 클릭으로 닫기
- 모달 열릴 때 body 스크롤 방지
- 애니메이션 효과

---

## ProjectModal 컴포넌트

프로젝트 상세 정보를 표시하는 모달입니다.

### 사용 방법

```tsx
import { useState } from 'react';
import ProjectModal from './components/ProjectModal';
import type { Project } from './sections/Portfolio';

const MyComponent = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const project: Project = {
    title: '프로젝트 제목',
    category: 'it',
    description: '간단한 설명',
    tags: ['React', 'TypeScript'],
    image: '🚀',
    client: '클라이언트명',
    duration: '2024.01 - 2024.06',
    results: ['성과 1', '성과 2'],
    detailedDescription: '상세 설명'
  };

  return (
    <>
      <button onClick={() => setSelectedProject(project)}>
        프로젝트 보기
      </button>

      <ProjectModal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </>
  );
};
```

### Props
- `isOpen`: 모달 열림 상태
- `onClose`: 모달 닫기 함수
- `project`: 프로젝트 데이터 (Project 타입)
