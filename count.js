// Declare the counter
let count = 0;

// Function to display the counter
function updateCount() {
  let element = document.getElementById("count");
  element.innerHTML = count;

  if (count >5) {
    element.style.color = "#14cefe"; 
  } 

  else if (count >0) {
    element.style.color = "#2ecc71"; 
  }  

  else if (count < 0) {
    element.style.color = "#e74c3c"; 
  } 
 
  else {
    element.style.color = "#34495e"; 
  }
    
  
  
}

// Function to increase the counter
function increaseCount() {
  count++;
  updateCount();
}

// Function to decrease the counter
function decreaseCount() {
  count--;
  updateCount();
}

// Function to reset the counter
function resetCount() {
  count = 0;
  updateCount();
}

// Function to save the counter
function saveCount() {
  localStorage.setItem("count", count);
}

// Function to load the counter
function loadCount() {
  let saved = localStorage.getItem("count");
  if (saved !== null) {
    count = Number(saved);
  }
  updateCount();

  



  
}