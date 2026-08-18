import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Signup() {
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1 className="auth-logo">DEAR MONDAY</h1>
        <form
          className="auth-form"
          onSubmit={(e) => {
            e.preventDefault();
            navigate("/login");
          }}
        >
          <input type="text" placeholder="이름" required />
          <input type="email" placeholder="이메일" required />
          <input type="password" placeholder="비밀번호" required />
          <input type="tel" placeholder="휴대폰번호" required />
          <button type="submit" className="btn btn-primary auth-submit">
            회원가입
          </button>
        </form>
      </div>
    </div>
  );
}
