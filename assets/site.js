(() => {
  const hash = document.getElementById('hash');
  const copy = document.getElementById('copyHash');
  copy?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(hash.textContent.trim());
      copy.textContent = 'คัดลอกแล้ว ✓';
      setTimeout(() => copy.textContent = 'คัดลอก SHA-256', 1800);
    } catch {
      hash.select?.();
    }
  });

  const btn = document.getElementById('downloadBtn');
  const isAndroid = /Android/i.test(navigator.userAgent);
  if (!isAndroid && btn) btn.title = 'ไฟล์ APK ใช้ติดตั้งบน Android';
})();
