const toastStack = document.getElementById("toastStack");
const confirmBtn = document.getElementById("btnConfirm");

function showToast(type, title, message, delay) {
  const toast = document.createElement("article");
  toast.className = `toast ${type}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  toastStack.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(16px)";
    setTimeout(() => toast.remove(), 220);
  }, delay);
}

window.addEventListener("load", () => {
  showToast("success", "Acesso autorizado", "Perfil carregado com sucesso.", 2800);
  showToast("warning", "Aviso de torneio", "Uma equipe está com status aguardando.", 4200);
  showToast("error", "Alerta de integridade", "Valide os dados antes da publicação.", 5600);
});

confirmBtn.addEventListener("click", () => {
  confirmBtn.classList.add("bounce");
  showToast("success", "Confirmação", "Ação registrada no protótipo.", 2200);
  setTimeout(() => confirmBtn.classList.remove("bounce"), 360);
});
