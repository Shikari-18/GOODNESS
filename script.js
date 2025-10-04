function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(function () {
      const btn = document.getElementById("m");
      const originalText = btn.textContent;
      btn.textContent = "Copied!";
      btn.style.color = "#fff";
      setTimeout(function () {
        btn.textContent = originalText;
      }, 2000);
    })
    .catch(function (err) {
      alert("Failed to copy: " + err);
    });
}
