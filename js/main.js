document.addEventListener('DOMContentLoaded', function(){
  // menu toggle
  var toggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('main-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      nav.style.display = (nav.style.display === 'block') ? 'none' : 'block';
    });
  }

  // newsletter
  var form = document.getElementById('newsletter-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var email = document.getElementById('email').value;
      if(email) alert('Thanks — subscribed: ' + email);
      form.reset();
    });
  }

  // dynamic year
  var y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
});
