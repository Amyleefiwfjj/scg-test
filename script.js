document.getElementById('launchButton').addEventListener('click', () => {
    console.log('버튼 클릭됨. 7개 창 열기 시도...');

    // [중요]
    // 'width=800,height=600,left=0,top=0' 부분은
    // 실제 7개 모니터의 해상도와 물리적 위치에 맞게 좌표를 수정해야 합니다.
    // left, top 값으로 창이 뜨는 위치를 지정할 수 있습니다.
    
    // 고유한 target 이름('screen1', 'screen2' 등)을 사용하면
    // 같은 이름의 창이 이미 열려있을 경우 새로 띄우지 않고 해당 창을 새로고침합니다.
    // 7개의 다른 스크린을 제어할 때는 고유 이름을 쓰는 것이 좋습니다.

    // 5개의 코딩된 페이지
    window.open('page1.html', 'screen1', 'width=800,height=600,left=0,top=0');
    window.open('page2.html', 'screen2', 'width=800,height=600,left=800,top=0');
    window.open('page3.html', 'screen3', 'width=800,height=600,left=1600,top=0');
    window.open('page4.html', 'screen4', 'width=800,height=600,left=0,top=600');
    window.open('page5.html', 'screen5', 'width=800,height=600,left=800,top=600');

    // 2개의 비디오 페이지
    window.open('video1.html', 'videoScreen1', 'width=1280,height=720,left=1600,top=600');
    window.open('video2.html', 'videoScreen2', 'width=1280,height=720,left=2880,top=600');

    console.log('7개 창 열기 명령 완료. (브라우저 팝업 차단 확인 필요)');
});