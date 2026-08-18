import { Link } from "react-router-dom";
import "./Auth.css";

export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1 className="auth-logo">DEAR MONDAY</h1>
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="아이디 또는 이메일" />
          <input type="password" placeholder="비밀번호" />
          <button type="submit" className="btn btn-primary auth-submit">
            로그인
          </button>
        </form>

        <div className="auth-links">
          <Link to="/signup">회원가입</Link>
          <span>|</span>
          <a href="#">아이디/비밀번호 찾기</a>
        </div>

        <div className="auth-divider">
          <span>SNS 계정으로 로그인</span>
        </div>

        <div className="social-buttons">
          <button type="button" className="social-btn kakao">
            카카오로 시작하기
          </button>
          <button type="button" className="social-btn naver">
            네이버로 시작하기
          </button>
          <button type="button" className="social-btn google">
            구글로 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
