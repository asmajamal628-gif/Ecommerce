/* Basic interactions for Week 1
   - sticky header on scroll
   - custom category dropdown open/close & selection
   - search form submit behavior
   - set current year in footer
*/
const categoryMenuIcon = document.getElementById('categoryMenuIcon');
const categorySidebar = document.getElementById('categorySidebar');
const closeCategorySidebar = document.getElementById('closeCategorySidebar');
const categorySidebarOverlay = document.getElementById('categorySidebarOverlay');

// Open sidebar
categoryMenuIcon.addEventListener('click', () => {
  categorySidebar.classList.add('open');
  categorySidebarOverlay.classList.add('show');
});

// Close sidebar
closeCategorySidebar.addEventListener('click', () => {
  categorySidebar.classList.remove('open');
  categorySidebarOverlay.classList.remove('show');
});

// Close when clicking overlay
categorySidebarOverlay.addEventListener('click', () => {
  categorySidebar.classList.remove('open');
  categorySidebarOverlay.classList.remove('show');
});




const joinBtn = document.getElementById('joinBtn');
const joinPopup = document.getElementById('joinPopup');
const closePopup = joinPopup.querySelector('.close');

// Open popup on button click
joinBtn.addEventListener('click', () => {
  joinPopup.style.display = 'flex';
});

// Close popup when clicking the close button
closePopup.addEventListener('click', () => {
  joinPopup.style.display = 'none';
});

// Close popup when clicking outside the popup content
window.addEventListener('click', (e) => {
  if(e.target === joinPopup) {
    joinPopup.style.display = 'none';
  }
});


const sidebar = document.getElementById('sidebar');
const sidebarTitle = document.getElementById('sidebarTitle');
const sidebarContent = document.getElementById('sidebarContent');
const closeSidebar = document.getElementById('closeSidebar');

const buttons = document.querySelectorAll('.action');

// Define content for each sidebar type
const sidebarData = {
  profile: `<p>Name: Asma Jamal</p>
            <p>Email: asma@example.com</p>`,
  messages: `<p>You have 3 new messages.</p>
             <ul>
               <li>Message 1</li>
               <li>Message 2</li>
               <li>Message 3</li>
             </ul>`,
  orders: `<p>Your recent orders:</p>
           <ul>
             <li>Order #12345</li>
             <li>Order #12346</li>
           </ul>`
};

// Add click event to each button
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.getAttribute('data-sidebar');
    sidebarTitle.textContent = type.charAt(0).toUpperCase() + type.slice(1); // set title
    sidebarContent.innerHTML = sidebarData[type]; // inject content
    sidebar.classList.add('open'); // open sidebar
  });
});

// Close sidebar
closeSidebar.addEventListener('click', () => {
  sidebar.classList.remove('open');
});

  
const infoLinks = document.querySelectorAll(".info-link");
const infoPopup = document.getElementById("infoPopup");
const infoPopupContent = document.getElementById("infoPopupContent");
const closeInfoPopup = document.getElementById("closeInfoPopup");

// Make sure keys exactly match data-info attributes
const infoPopupData = {
  help: `
    <h2>Help Center</h2>
    <p>Here you’ll find answers to common questions:</p>
    <ul>
      <li>How to place an order?</li>
      <li>How to track my shipment?</li>
      <li>How to change my password?</li>
    </ul>
  `,
  refund: `
    <h2>Money Refund Policy</h2>
    <p>We offer a 7-day refund for unused products. Contact support for assistance.</p>
  `,
  shipping: `
    <h2>Shipping Information</h2>
    <p>We deliver worldwide. Standard shipping takes 5–7 business days.</p>
  `,
  contact: `
    <h2>Contact Us</h2>
    <form>
      <label>Your Name</label>
      <input type="text" placeholder="Enter your name" required>
      <label>Email</label>
      <input type="email" placeholder="Enter your email" required>
      <label>Message</label>
      <textarea placeholder="Write your message"></textarea>
      <button type="submit" class="submit-btn">Send</button>
    </form>
  `
};

// Open popup dynamically
infoLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const key = link.getAttribute("data-info"); // make sure we read attribute
    if (infoPopupData[key]) {                   // check if key exists
      infoPopupContent.innerHTML = infoPopupData[key];
      infoPopup.style.display = "flex";
    } else {
      console.error(`No popup data found for key: ${key}`);
    }
  });
});

// Close popup
closeInfoPopup.addEventListener("click", () => {
  infoPopup.style.display = "none";
});


//about link
const aboutLinks = document.querySelectorAll(".about-link");
const aboutPopup = document.getElementById("aboutPopup");
const aboutContentArea = document.getElementById("aboutContentArea");
const closeAboutPopup = document.getElementById("closeAboutPopup");

const aboutData = {
  about: {
    icon: "info",
    title: "About Us",
    text: "We are an innovative eCommerce platform delivering the best products worldwide with trust and speed."
  },
  store: {
    icon: "store",
    title: "Find Store",
    text: `
      Locate our store easily using Google Maps:
      <iframe class="map-frame" 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.092098693137!2d-122.4194154846812!3d37.77492927975981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c2a7e4b5f%3A0xaadf11dcd7f3c7e!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1675210000000!5m2!1sen!2sus" 
        allowfullscreen="" loading="lazy">
      </iframe>
    `
  },
  categories: {
    icon: "category",
    title: "Categories",
    text: "Explore our top categories: <br> 📱 Electronics <br> 👕 Fashion <br> 🏠 Home Decor <br> 🎁 Gift Items"
  },
  blog: {
    icon: "article",
    title: "Our Blog",
    text: `
      <div class="blog-banner">
        <img src="https://via.placeholder.com/600x200/4CAF50/ffffff?text=Latest+Blog+Posts" 
             alt="Blog Banner" style="width:100%; border-radius:10px; margin-bottom:15px;">
      </div>
      
      <p>✨ Stay updated with the latest trends, guides, and eCommerce tips on our blog.</p>
      
      <div class="blog-grid" style="display:flex; gap:15px; flex-wrap:wrap; justify-content:center; margin-top:15px;">
        
        <div class="blog-card" style="width:240px; background:#f9f9f9; border-radius:10px; padding:10px; text-align:left; transition:0.3s;">
          <img src="assets/Mask group (1).png" alt="Blog 1" style="width:100%; border-radius:8px; margin-bottom:8px;">
          <h3 style="font-size:16px; margin:5px 0;">Summer Fashion Trends</h3>
          <p style="font-size:14px; color:#555;">Explore what’s hot this summer in men’s and women’s wear.</p>
        </div>
        
        <div class="blog-card" style="width:240px; background:#f9f9f9; border-radius:10px; padding:10px; text-align:left; transition:0.3s;">
          <img src="assets/Mask group (2).png" alt="Blog 2" style="width:100%; border-radius:8px; margin-bottom:8px;">
          <h3 style="font-size:16px; margin:5px 0;">Top Tech Gadgets</h3>
          <p style="font-size:14px; color:#555;">Latest accessories and gadgets to make your life smarter.</p>
        </div>
        
        <div class="blog-card" style="width:240px; background:#f9f9f9; border-radius:10px; padding:10px; text-align:left; transition:0.3s;">
          <img src="assets/Mask group copy.png"" alt="Blog 3" style="width:100%; border-radius:8px; margin-bottom:8px;">
          <h3 style="font-size:16px; margin:5px 0;">Home Décor Ideas</h3>
          <p style="font-size:14px; color:#555;">Upgrade your home with stylish yet affordable items.</p>
        </div>
        
      </div>
    `
  }
  
};
//aboutlinks
aboutLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const type = link.dataset.popup;
    const data = aboutData[type];
    aboutContentArea.innerHTML = `
      <h2><span class="material-icons">${data.icon}</span> ${data.title}</h2>
      <p>${data.text}</p>
    `;
    aboutPopup.classList.add("show");
  });
});

closeAboutPopup.addEventListener("click", () => {
  aboutPopup.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target === aboutPopup) {
    aboutPopup.classList.remove("show");
  }
});

//partnership
const footerLinks = document.querySelectorAll(".footer-link");
const footerPopup = document.getElementById("footerPopup");
const popupContentArea = document.getElementById("popupContentArea");
const closeFooterPopup = document.getElementById("closeFooterPopup");

const popupData = {
  about: {
    icon: "info",
    title: "About Us",
    text: "Welcome to our store! 🌟 We provide premium quality products, secure payments, and fast delivery worldwide."
  },
  contact: {
    icon: "call",
    title: "Contact Us",
    text: "📧 Email: support@example.com <br> 📞 Phone: +123 456 7890 <br> 🕒 Available 24/7"
  },
  privacy: {
    icon: "lock",
    title: "Privacy Policy",
    text: "🔒 Your privacy is our top priority. We ensure your personal data stays safe and protected at all times."
  },
  terms: {
    icon: "gavel",
    title: "Terms & Conditions",
    text: "📜 By using our website, you agree to our policies, including shipping, returns, and secure payments."
  }
};

footerLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const type = link.dataset.popup;
    const data = popupData[type];
    popupContentArea.innerHTML = `
      <h2><span class="material-icons">${data.icon}</span> ${data.title}</h2>
      <p>${data.text}</p>
    `;
    footerPopup.classList.add("show");
  });
});

closeFooterPopup.addEventListener("click", () => {
  footerPopup.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target === footerPopup) {
    footerPopup.classList.remove("show");
  }
});
//english link
const dropdownBtn = document.getElementById("dropdownBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const selectedOption = document.getElementById("selectedOption");
  const dropdown = dropdownBtn.parentElement;

  let selectedLang = "English";
  let selectedCurrency = "USD";

  // Toggle dropdown
  dropdownBtn.addEventListener("click", () => {
    dropdown.classList.toggle("show");
  });

  // Handle selection
  dropdownMenu.querySelectorAll("a").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();

      if (item.dataset.lang) {
        selectedLang = item.dataset.lang;
      }
      if (item.dataset.currency) {
        selectedCurrency = item.dataset.currency;
      }

      // Update button text
      selectedOption.textContent = `${selectedLang}, ${selectedCurrency}`;

      // Close dropdown
      dropdown.classList.remove("show");
    });
  });

  // Close if clicked outside
  window.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });

// Ship To Dropdown
const shipBtn = document.getElementById("shipBtn");
const shipMenu = document.getElementById("shipMenu");
const selectedCountry = document.getElementById("selectedCountry");
const shipDropdown = shipBtn.parentElement;

shipBtn.addEventListener("click", () => {
  shipDropdown.classList.toggle("show");
});

shipMenu.querySelectorAll("a").forEach(item => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    selectedCountry.textContent = item.dataset.country;
    shipDropdown.classList.remove("show");
  });
});

// Close dropdowns if clicked outside
window.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) dropdown.classList.remove("show");
  if (!shipDropdown.contains(e.target)) shipDropdown.classList.remove("show");
});






//menulink

// Get elements
const menuLink = document.getElementById("menuLink");
const menuPopup = document.getElementById("menuPopup");
const closeMenu = document.getElementById("closeMenu");

// Open popup
menuLink.addEventListener("click", (e) => {
  e.preventDefault();
  menuPopup.style.display = "flex";
});

// Close popup
closeMenu.addEventListener("click", () => {
  menuPopup.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === menuPopup) {
    menuPopup.style.display = "none";
  }
});

//projectlink
const projectsLink = document.getElementById("projectsLink");
const projectsPopup = document.getElementById("projectsPopup");
const closeProjects = document.getElementById("closeProjects");

// Open popup
projectsLink.addEventListener("click", (e) => {
  e.preventDefault();
  projectsPopup.style.display = "flex";
});

// Close popup
closeProjects.addEventListener("click", () => {
  projectsPopup.style.display = "none";
});

// Close when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === projectsPopup) {
    projectsPopup.style.display = "none";
  }
});

//gift
const giftBtn = document.getElementById("giftBtn");
const giftPopup = document.getElementById("giftPopup");
const closeGift = document.getElementById("closeGift");

giftBtn.addEventListener("click", (e) => {
  e.preventDefault();
  giftPopup.style.display = "flex";
});

closeGift.addEventListener("click", () => {
  giftPopup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === giftPopup) giftPopup.style.display = "none";
});

// Close on ESC
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") giftPopup.style.display = "none";
});

//hotoffer
const hotOffersBtn = document.getElementById("hotOffersBtn");
const hotOffersPopup = document.getElementById("hotOffersPopup");
const closeOffers = document.getElementById("closeOffers");

hotOffersBtn.addEventListener("click", (e) => {
  e.preventDefault();
  hotOffersPopup.style.display = "flex";
});

closeOffers.addEventListener("click", () => {
  hotOffersPopup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === hotOffersPopup) {
    hotOffersPopup.style.display = "none";
  }
});
//login
const loginBtn = document.querySelector(".btn-ghost");
const loginPanel = document.getElementById("loginPanel");
const closeLogin = document.getElementById("closeLogin");
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

// Open sidebar
loginBtn.addEventListener("click", () => {
  loginPanel.style.display = "flex";
  setTimeout(() => loginPanel.classList.add("active"), 10);
});

// Close sidebar
closeLogin.addEventListener("click", () => {
  loginPanel.classList.remove("active");
  setTimeout(() => loginPanel.style.display = "none", 400);
});

// Close if click outside
window.addEventListener("click", (e) => {
  if (e.target === loginPanel) {
    loginPanel.classList.remove("active");
    setTimeout(() => loginPanel.style.display = "none", 400);
  }
});

// Tab switching
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

document.addEventListener("DOMContentLoaded", function() {
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach(dropdown => {
    const btn = dropdown.querySelector(".dropbtn");
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();

      // Close other dropdowns
      dropdowns.forEach(d => {
        if (d !== dropdown) d.classList.remove("show");
      });

      // Toggle current dropdown
      dropdown.classList.toggle("show");
    });
  });

  // Close all dropdowns if clicked outside
  window.addEventListener("click", () => {
    dropdowns.forEach(dropdown => dropdown.classList.remove("show"));
  });
});



document.addEventListener('DOMContentLoaded', function () {
  // Sticky header (shrinks/attaches when user scrolls)
  (function stickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) header.classList.add('sticky');
      else header.classList.remove('sticky');
    });
  })();

  // Custom category dropdown
  (function customSelect() {
    const cs = document.getElementById('category-select');
    if (!cs) return;
    const toggle = cs.querySelector('.cs-toggle');
    const list = cs.querySelector('.cs-list');
    const options = Array.from(cs.querySelectorAll('.cs-list li'));

    function closeList() {
      cs.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-expanded', 'false');
      list.hidden = true;
    }
    function openList() {
      cs.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-expanded', 'true');
      list.hidden = false;
      list.focus();
    }

    toggle.addEventListener('click', function (e) {
      const open = cs.getAttribute('aria-expanded') === 'true';
      if (open) closeList();
      else openList();
    });

    // option selection
    options.forEach(opt => {
      opt.addEventListener('click', function () {
        options.forEach(o => o.removeAttribute('aria-selected'));
        this.setAttribute('aria-selected', 'true');
        toggle.textContent = this.textContent + ' ▾';
        closeList();
      });
    });

    // close on outside click
    document.addEventListener('click', function (e) {
      if (!cs.contains(e.target)) closeList();
    });

    // keyboard support (basic)
    cs.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeList();
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const open = cs.getAttribute('aria-expanded') === 'true';
        if (open) closeList(); else openList();
      }
    });
  })();

  // Search form submit (demo behavior)
  (function searchForm() {
    const form = document.querySelector('.search-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('.search-input');
      const q = input.value.trim();
      if (!q) {
        alert('Please enter a search term.');
        input.focus();
        return;
      }
      // For demo: navigate to /search.html?q=... (replace with your real search page)
      const searchUrl = '/search.html?q=' + encodeURIComponent(q);
      window.location.href = searchUrl;
    });
  })();

  // Set current year in footer
  (function setYear() {
    const y = new Date().getFullYear();
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = y;
  })();
});

// Deals & Offers countdown with small pulse animation on change
(function () {
  const deals = document.querySelector('.deals-row');
  if (!deals) return;

  // Read deadline ISO from data attribute, fallback = 4 days from now
  const deadlineAttr = deals.getAttribute('data-deadline');
  let target = deadlineAttr ? new Date(deadlineAttr) : new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
  if (isNaN(target.getTime())) {
    // invalid date fallback
    target = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
  }

  // Find the 4 .num nodes in the order Days, Hour, Min, Sec
  const numNodes = Array.from(deals.querySelectorAll('.timer .time-box .num'));
  if (numNodes.length < 4) return;

  // Helper: set text and animate if changed
  function setAndPulse(node, text) {
    if (!node) return;
    const prev = node.textContent;
    if (prev !== String(text)) {
      node.textContent = String(text);
      node.classList.add('pulse');
      // remove class after animation time
      window.setTimeout(() => node.classList.remove('pulse'), 220);
    }
  }

  // Compute remaining time and update DOM
  function updateOnce() {
    const now = new Date();
    let diff = target - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);
    const seconds = Math.floor(diff / 1000);

    // update nodes (pad hours/min/sec to 2 digits)
    setAndPulse(numNodes[0], String(days));
    setAndPulse(numNodes[1], String(hours).padStart(2, '0'));
    setAndPulse(numNodes[2], String(minutes).padStart(2, '0'));
    setAndPulse(numNodes[3], String(seconds).padStart(2, '0'));

    // return whether finished
    return target - now <= 0;
  }

  // initial update
  let finished = updateOnce();

  // update every second
  const id = setInterval(() => {
    finished = updateOnce();
    if (finished) {
      clearInterval(id);
      // Optional: replace timer with "Expired" or hide deals section
      // deals.querySelector('.timer').textContent = 'Expired';
      // deals.style.display = 'none';
    }
  }, 1000);
})();
document.getElementById("inquiryForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let item = document.getElementById("item").value.trim();
  let details = document.getElementById("details").value.trim();
  let quantity = document.getElementById("quantity").value.trim();
  let unit = document.getElementById("unit").value;

  if (!item || !details || !quantity || !unit) {
    alert("⚠️ Please fill in all fields before submitting.");
    return;
  }

  alert(`✅ Inquiry Sent!\n\nItem: ${item}\nDetails: ${details}\nQuantity: ${quantity} ${unit}`);
  
  // Clear form after submit
  document.getElementById("inquiryForm").reset();
});


  // slight press on mousedown; resets on mouseup/leave
  document.querySelectorAll('.product-item').forEach(el=>{
    el.addEventListener('mousedown', ()=> el.style.transform = 'translateY(0)');
    ['mouseup','mouseleave','blur'].forEach(evt =>
      el.addEventListener(evt, ()=> el.style.transform = '')
    );
  });

  // demo pager number (visual only)
  const status = document.querySelector('.rec-pager-status b');
  let page = 1, total = 10;
  document.querySelectorAll('.rec-pager-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      page = btn.dataset.dir === 'next' ? Math.min(total, page+1) : Math.max(1, page-1);
      status.textContent = page;
    });
  });

  
(function(){
  const form = document.getElementById('newsletter-form');
  const email = document.getElementById('newsletter-email');
  const msg = document.getElementById('newsletter-msg');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const v = (email.value || '').trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(v)){
      msg.style.display = 'block';
      msg.style.color = '#b91c1c';
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    msg.style.display = 'block';
    msg.style.color = '#065f46';
    msg.textContent = 'Thanks — you are subscribed!';
    form.reset();
    setTimeout(()=> msg.style.display = 'none', 3500);
  });
})();


document.addEventListener("DOMContentLoaded", () => {
  const addCartBtns = document.querySelectorAll(".add-cart-btn");

  // Local storage se cart load karo
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  addCartBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // agar button link ke andar hai toh page reload na ho

      const product = btn.closest(".product-item");
      const title = product.querySelector(".pi-desc").innerText;
      const price = parseFloat(product.querySelector(".pi-price").innerText.replace("$", ""));
      const img = product.querySelector("img").src;

      // Cart me product add karo
      cart.push({ title, price, img, qty: 1 });

      // Local storage me save karo
      localStorage.setItem("cart", JSON.stringify(cart));

      // Chhoti si notification
      alert(`${title} added to cart!`);
    });
  });
});




