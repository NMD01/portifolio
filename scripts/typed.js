document.addEventListener("DOMContentLoaded", () => {
  new Typed("#typed-titulo", {
   strings: [
        'Desenvolvedor web fullstack <span class="react">React</span> e <span class="node">Node.js</span>',
      ],
      typeSpeed: 30,
      backSpeed: 30,
      loop: false, 
      showCursor: false,
      smartBackspace: false, 

      onComplete: function(){
        startParagrafo()
      }
  });


  function startParagrafo() {
    new Typed("#typed-paragrafo", {
      strings: [
        "Construo aplicações modernas, escaláveis e focadas na experiência do usuário."
      ],
      typeSpeed: 20,
      backSpeed: 30,
      loop: false, 
      showCursor: false,
      smartBackspace: false, 
    });
  }
});