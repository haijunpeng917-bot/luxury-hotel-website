const reserveForm = document.querySelector(".reserve-form");

reserveForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = reserveForm.querySelector("button");
  button.textContent = "Request Sent";
  button.disabled = true;
  setTimeout(() => {
    button.textContent = "Request Availability";
    button.disabled = false;
    reserveForm.reset();
  }, 2200);
});
