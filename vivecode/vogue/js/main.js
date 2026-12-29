document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.querySelector('.wrap');
  const menuBtn = document.querySelector('.menu-btn');
  const contentWrap = document.querySelector('.content-wrap');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.grid-section');

  // 햄버거 버튼 클릭: 3D 사이드바 메뉴 열기/닫기
  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    wrap.classList.toggle('menu-open');
  });

  // 메뉴가 열린 상태에서 메인 영역 클릭 시 닫기
  contentWrap.addEventListener('click', () => {
    if (wrap.classList.contains('menu-open')) {
      wrap.classList.remove('menu-open');
    }
  });

  // 섹션 내 개별 박스 각각 360도 플립 트리거
  function triggerBoxFlip(section) {
    const boxes = section.querySelectorAll('.box');
    boxes.forEach((box) => {
      box.classList.remove('flip-active');
      void box.offsetWidth; // 리플로우 강제 실행으로 애니메이션 재시작
      box.classList.add('flip-active');
    });
  }

  // 사이드바 메뉴 클릭: 섹션 전환 + 3D 메뉴 닫기 + 개별 박스 360도 플립
  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.dataset.target;
      const targetSection = document.getElementById(targetId);

      if (!targetSection) return;

      navItems.forEach((nav) => nav.classList.remove('active'));
      item.classList.add('active');

      sections.forEach((sec) => sec.classList.remove('active'));
      targetSection.classList.add('active');

      wrap.classList.remove('menu-open');
      triggerBoxFlip(targetSection);
    });
  });
});
