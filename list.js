// Change main product image on thumbnail click
function changeImage(el) {
    document.getElementById("mainImage").src = el.src;
  }
  
  
 
  const saveBtn = document.getElementById("saveBtn");

  saveBtn.addEventListener("click", function () {
    this.classList.toggle("saved");

    if (this.classList.contains("saved")) {
      this.textContent = "❤️ Saved";
    } else {
      this.textContent = "♡ Save for later";
    }
  });

  // Handle tab switching
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // remove active classes
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    // add to clicked
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});



  