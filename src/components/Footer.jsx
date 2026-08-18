import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <span className="footer-logo">DEAR MONDAY</span>
          <ul className="footer-links">
            <li>
              <a href="#">이용약관</a>
            </li>
            <li>
              <a href="#">개인정보처리방침</a>
            </li>
            <li>
              <a href="#">쇼핑몰 이용안내</a>
            </li>
          </ul>
        </div>
        <div className="footer-info">
          <p>
            (주)디어먼데이 대표 이기원 사업자등록번호 123-45-67890
            <br />
            서울시 서대문구 남가좌2동 고객센터 02-1234-5678
          </p>
          <p className="footer-copy">Copyright © DEAR MONDAY. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
