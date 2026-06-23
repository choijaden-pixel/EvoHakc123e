document.addEventListener('DOMContentLoaded', () => {
    const buyButton = document.getElementById('buyButton');
    
    // 구매 버튼 클릭 시 알림창
    buyButton.addEventListener('click', (e) => {
        e.preventDefault();
        alert('개인디엠 주세요');
    });

    // 부드러운 스크롤
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
