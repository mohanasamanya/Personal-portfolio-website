document.getElementById('toggleModeBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

const topBtn = document.getElementById('topBtn');

window.addEventListener('scroll', () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = 'block';
    } else {
        topBtn.style.display = 'none';
    }
});



document.getElementById('specificLink').addEventListener('click', (event) => {
    alert('You clicked to view the Resume!');
});





let topButton = document.getElementById("scrollToTopBtn");

// When the user clicks on the button, scroll to the top of the document
topButton.addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
