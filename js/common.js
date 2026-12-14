
function copyPrompt(elementId) {
  const text = document.getElementById(elementId);

  if (!text || !text.value.trim()) {
    alert("目前沒有可複製的內容");
    return;
  }

  navigator.clipboard.writeText(text.value)
    .then(() => alert("提示詞已複製！"))
    .catch(() => {
      text.select();
      document.execCommand("copy");
      alert("請確認已複製內容");
    });
}

