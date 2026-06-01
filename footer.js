// VCPC 공통 푸터 — 모든 서브 페이지에서 #footer 에 주입
document.getElementById('footer').outerHTML = `
<footer class="footer" data-screen-label="푸터">
  <div class="container">
    <img class="f-logo" src="assets/logo.svg" alt="VCPC" />
    <div class="f-cols">
      <div class="f-left">
        <div class="blk"><div class="k">본사</div><div class="v">Số 33 Ngõ 294/2 Kim Mã, Phường Ngọc Hà, Thành phố Hà Nội.</div></div>
        <div class="blk"><div class="k">Tel</div><div class="v">(+84) 123 456 780</div></div>
        <div class="blk"><div class="k">Time</div><div class="v">Thứ 2 - Thứ 6 | 09:00 - 17:00
(Nghỉ trưa 12:00 - 13:00, cuối tuần và ngày Lễ)</div></div>
        <div class="legal">법정대리인: Nguyễn Văn Cương (Mr.)</div>
        <div class="copy">저작권은 VCPC에 귀속됩니다 ©</div>
      </div>
      <div class="f-nav">
        <div class="col">
          <h4>VCPC소개</h4>
          <a href="VCPC 소개.html">About VCPC</a>
          <a href="VCPC 소개.html">주요 서비스 안내</a>
        </div>
        <div class="col">
          <h4>뉴스&이벤트</h4>
          <a href="뉴스 이벤트.html">공지사항</a>
          <a href="뉴스 이벤트.html">저작권 뉴스</a>
          <a href="뉴스 이벤트.html">법령 문서</a>
          <a href="뉴스 이벤트.html">자료실</a>
          <a href="뉴스 이벤트.html">이벤트</a>
        </div>
        <div class="col">
          <h4>저작권 서비스</h4>
          <a href="저작권 서비스.html">VICD 코드 발급 조회</a>
          <a href="저작권 서비스.html">저작권 공시 조회</a>
          <a href="저작권 서비스.html">국가 저작물 조회</a>
          <a href="저작권 서비스.html">행정 신청 서비스</a>
          <a href="저작권 서비스.html">포괄적 저작권/저작인접권 보호 컨설팅 서비스</a>
          <a href="저작권 서비스.html">저작권/저작인접권 관리 신탁/위탁 서비스</a>
          <a href="저작권 서비스.html">저작권 감정 서비스</a>
          <a href="저작권 서비스.html">저작권 침해신고</a>
        </div>
        <div class="col">
          <h4>고객센터</h4>
          <a href="고객센터.html">이용 안내</a>
          <a href="고객센터.html">자주 묻는 질문 (FAQ)</a>
          <a href="고객센터.html">1:1문의</a>
        </div>
      </div>
    </div>
  </div>
</footer>`;
