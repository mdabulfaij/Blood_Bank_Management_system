document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");
  const requestForm = document.getElementById("requestForm");

  if (donorForm) {
    donorForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Donor registered successfully!");
      donorForm.reset();
    });
  }

  if (requestForm) {
    requestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Blood request submitted!");
      requestForm.reset();
    });
  }
});

