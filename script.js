// 年表示
document.getElementById('year').textContent = new Date().getFullYear();


// デモ用フォーム（実際の送信は行わず、画面に表示）
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  const result = document.getElementById('result');
  if (!name || !message) {
    result.textContent = '未入力の項目があります。';
    return;
  }
  result.textContent = `送信しました（デモ）：${name} さん「${message}」`;
  e.target.reset();
});
