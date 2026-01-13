function showToast(message, type = "success") {
  const toastEl = document.getElementById("appToast");
  const toastMsg = document.getElementById("toastMessage");

  toastMsg.innerText = message;

  toastEl.classList.remove(
    "text-bg-success",
    "text-bg-danger",
    "text-bg-warning"
  );

  if (type === "success") toastEl.classList.add("text-bg-success");
  if (type === "error") toastEl.classList.add("text-bg-danger");
  if (type === "warning") toastEl.classList.add("text-bg-warning");

  new bootstrap.Toast(toastEl, { delay: 3000 }).show();
}
