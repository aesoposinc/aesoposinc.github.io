import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('문의해 주셔서 감사합니다. 빠른 시일 내에 연락드리겠습니다.');
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">문의하기</h2>
        <p className="section-subtitle">Contact Us</p>

        <div className="contact-content">
          <div className="contact-info">
            <h3>주식회사 이솝이야기</h3>
            <p className="contact-description">
              비즈니스 문의나 프로젝트 상담이 필요하시면 언제든지 연락 주세요.
              전문 컨설턴트가 친절하게 안내해 드리겠습니다.
            </p>

            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h4>이메일</h4>
                <p>contact@aesopos.com</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📞</div>
              <div>
                <h4>전화</h4>
                <p>02-XXXX-XXXX</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <h4>주소</h4>
                <p>서울특별시 강남구 테헤란로 XXX</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🕐</div>
              <div>
                <h4>운영시간</h4>
                <p>평일 09:00 - 18:00</p>
                <p className="sub-text">주말 및 공휴일 휴무</p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">이름 *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="홍길동"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">이메일 *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">회사명</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="회사명을 입력해주세요"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">문의내용 *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  placeholder="문의하실 내용을 자세히 작성해주세요"
                />
              </div>

              <button type="submit" className="submit-btn">
                문의 보내기
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
