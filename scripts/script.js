const titles = document.querySelectorAll('.accordion-title');
console.log(titles)
titles.forEach(title => {
  title.addEventListener('click', () => {
    const content = title.nextElementSibling;
    content.classList.toggle('active');
  });
});