/* Basic interactions for Week 1
   - sticky header on scroll
   - custom category dropdown open/close & selection
   - search form submit behavior
   - set current year in footer
*/

  

document.addEventListener("DOMContentLoaded", function() {
  const dropBtn = document.querySelector(".dropbtn");
  const dropdownContent = document.querySelector(".dropdown-content");

  dropBtn.addEventListener("click", function(e) {
    e.preventDefault();
    dropdownContent.style.display =
      dropdownContent.style.display === "block" ? "none" : "block";
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", function(e) {
    if (!e.target.matches(".dropbtn")) {
      dropdownContent.style.display = "none";
    }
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


(function(){
  // Configuration: which blocks to open on page load (change names if needed)
  const openOnLoad = ['category']; // e.g. ['category','brands'] or [] for all closed

  // Utility: animate open by setting maxHeight to scrollHeight then removing it after transition
  function openBlock(block){
    const body = block.querySelector('.filter-body');
    if(!body) return;
    block.classList.add('open');
    // measure
    const start = body.scrollHeight;
    body.style.maxHeight = start + 'px';
    body.style.opacity = 1;
    // after transition, keep max-height unset so content can grow naturally
    const once = ()=> {
      body.style.maxHeight = 'none';
      body.removeEventListener('transitionend', once);
    };
    body.addEventListener('transitionend', once);
  }

  // Utility: animate close by setting maxHeight to scrollHeight then to 0
  function closeBlock(block){
    const body = block.querySelector('.filter-body');
    if(!body) return;
    // set explicit start height (if previously 'none')
    body.style.maxHeight = body.scrollHeight + 'px';
    // force repaint so the browser registers the start height
    body.getBoundingClientRect();
    // then collapse
    body.style.maxHeight = '0px';
    body.style.opacity = 0;
    block.classList.remove('open');
  }

  // Initialize all filter blocks
  document.querySelectorAll('.filter-block').forEach(block=>{
    const body = block.querySelector('.filter-body');
    // if no body, nothing to do
    if(!body) return;

    // Start: closed unless included in openOnLoad
    if(openOnLoad.includes(block.dataset.block)){
      // open instantly without animation (set maxHeight to none)
      block.classList.add('open');
      body.style.maxHeight = 'none';
      body.style.opacity = 1;
    } else {
      // ensure closed initial state
      block.classList.remove('open');
      body.style.maxHeight = '0px';
      body.style.opacity = 0;
    }

    // Head click toggles open/close
    const head = block.querySelector('.filter-head');
    head.addEventListener('click', (e)=>{
      e.preventDefault();
      const isOpen = block.classList.contains('open');
      if(isOpen){
        closeBlock(block);
      } else {
        openBlock(block);
      }
    });

    // "See all" link — toggles expanded content
    const seeAll = block.querySelector('.see-all[data-toggle-more]');
    if(seeAll){
      seeAll.addEventListener('click', (ev)=>{
        ev.preventDefault();
        const expanded = seeAll.classList.toggle('expanded');
        // If expanding, reveal more items inside the same body by toggling a class
        // (we assume additional items are present in the DOM but hidden via CSS, or you can append them)
        // For visual demo we expand the block height (no content injection required)
        if(!block.classList.contains('open')) openBlock(block); // ensure block open
        // optionally you could reveal hidden items by toggling .show-all on the body:
        body.classList.toggle('show-all', expanded);
        // when expanding we want the body to grow to full content
        // set maxHeight to scrollHeight then clear if expanded
        if(expanded){
          body.style.maxHeight = body.scrollHeight + 'px';
          // after expanded transition, keep natural height
          const once = ()=>{
            body.style.maxHeight = 'none';
            body.removeEventListener('transitionend', once);
          };
          body.addEventListener('transitionend', once);
        } else {
          // collapse back to show-only-first-state (call close then open to animate to limited height)
          // If you have a "limited height" for show-less state, you can set it here. For simplicity we collapse then open.
          closeBlock(block);
          // reopen to show the smaller content (you can fine-tune per block)
          setTimeout(()=> openBlock(block), 260);
        }
      });
    }
  });

  // Optional: keyboard accessibility (toggle with Enter/Space)
  document.querySelectorAll('.filter-head').forEach(h=>{
    h.setAttribute('tabindex', '0');
    h.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        h.click();
      }
    });
  });

})();

// Topbar controls (view toggle + sort + verified events)
document.addEventListener('DOMContentLoaded', function(){
  // view toggles
  document.querySelectorAll('.view-toggle .vt-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.view-toggle .vt-btn').forEach(b=>{
        b.classList.remove('active');
        b.setAttribute('aria-pressed','false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed','true');
      const view = btn.dataset.view;
      // custom event to let other code react (product grid listener)
      document.dispatchEvent(new CustomEvent('products:viewchange',{detail:{view}}));
    });
  });

  // sort select
  const sortEl = document.getElementById('sortSelect');
  if(sortEl){
    sortEl.addEventListener('change', function(){
      document.dispatchEvent(new CustomEvent('products:sort',{detail:{ sort: this.value }}));
    });
  }

  

  // verified only
  const verifiedEl = document.getElementById('verifiedOnly');
  if(verifiedEl){
    verifiedEl.addEventListener('change', function(){
      document.dispatchEvent(new CustomEvent('products:verified',{detail:{ verified: this.checked }}));
    });
  }
});

const pageBtns = document.querySelectorAll(".page-btn");

  // When a page is clicked
  pageBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const pageNum = btn.dataset.page;
      localStorage.setItem("activePage", pageNum); // save in localStorage
    });
  });

  // On page load, restore active page
  const savedPage = localStorage.getItem("activePage");
  if (savedPage) {
    pageBtns.forEach(b => b.classList.remove("active"));
    const activeBtn = document.querySelector(`.page-btn[data-page="${savedPage}"]`);
    if (activeBtn) activeBtn.classList.add("active");
  } else {
    // default to page 1
    document.querySelector('.page-btn[data-page="1"]').classList.add("active");
  }




  const wishBtns = document.querySelectorAll(".wish");

  wishBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // toggle only this button
      btn.classList.toggle("active");

      // also change symbol between empty and filled heart
      btn.textContent = btn.classList.contains("active") ? "❤" : "♡";
    });
  });


   
