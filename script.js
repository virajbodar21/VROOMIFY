
document.addEventListener('DOMContentLoaded',function(){
 
  const links = document.querySelectorAll('.main-nav a');
  links.forEach(a=>{if(location.pathname.endsWith(a.getAttribute('href'))){a.classList.add('active')}})


  const form = document.getElementById('bookingForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      alert('Thanks! Your request has been received. We will contact you soon.');
      form.reset();
    })
  }
});