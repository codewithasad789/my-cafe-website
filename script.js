document.getElementById('reservationForm').addEventListener('submit', function(e) {
  e.preventDefault(); // page reload nahi hoga
  
  // Basic validation
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  
  if(name === "" || phone === "") {
    alert("Please fill Name and Phone");
    return;
  }
  
  // Success message show karo
  document.getElementById('successMsg').classList.remove('hidden');
  this.reset(); // form clear kar do
});