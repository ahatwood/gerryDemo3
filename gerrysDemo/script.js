document.addEventListener('DOMContentLoaded',function(){
  const toggle=document.getElementById('nav-toggle');
  const nav=document.getElementById('nav');
  toggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  // close menu when clicking a link (mobile)
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
  // Language switcher
  const LANG_KEY = 'gerrys_lang';
  const langSelect = document.getElementById('lang-select');

  const translations = {
    en: {
      'nav.home':'Home', 'nav.about':'About', 'nav.merch':'Merch', 'nav.contact':'Contact',
      'hero.title':'Welcome to Gerry\'s Variety Store', 'hero.lead':'Locally-loved goods, friendly faces, and something for everyone.', 'hero.cta':'Shop Now',
      'about.title':'About Gerry\'s Variety', 'about.p1':document.querySelector('[data-i18n="about.p1"]').textContent,
      'about.p2':document.querySelector('[data-i18n="about.p2"]').textContent,'about.p3':document.querySelector('[data-i18n="about.p3"]').textContent,
      'reviews.title':'What people say',
      'merch.title':'Merch','merch.lead':'Grab a keepsake or a gift — show your Gerry\'s love.',
      'contact.title':'Contact Us','contact.formTitle':'Send us a message','contact.name':'Name','contact.email':'Email','contact.message':'Message','contact.send':'Send Message'
    },
    es: {
      'nav.home':'Inicio', 'nav.about':'Acerca', 'nav.merch':'Merch', 'nav.contact':'Contacto',
      'hero.title':'Bienvenido a Gerry\'s Variety Store', 'hero.lead':'Productos locales, caras amigables y algo para todos.', 'hero.cta':'Comprar ahora',
      'about.title':'Acerca de Gerry\'s Variety',
      'about.p1':'Gerry\'s ha servido con orgullo al vecindario durante años, convirtiéndose en más que una tienda: es un lugar familiar donde rostros amistosos, servicio confiable y un verdadero sentido de comunidad se unen. Desde el momento en que entras por la puerta, te reciben con una sonrisa y un equipo que realmente se preocupa por ayudarte a encontrar exactamente lo que necesitas. Nos enorgullece conocer a nuestros clientes, apoyar a nuestros vecinos y ser una parte confiable de la vida cotidiana en la comunidad.',
      'about.p2':'Ya sea que vengas por productos esenciales diarios, busques un regalo único y considerado, o quieras apoyar a favoritos locales, Gerry\'s ofrece una variedad cuidadosamente seleccionada de productos para cada necesidad. Estantes con artículos confiables y hallazgos especiales que no verás en cualquier lugar. Creemos que comprar debe ser conveniente, agradable y personal — y eso es exactamente lo que nos esforzamos en ofrecer todos los días.',
      'about.p3':'En Gerry\'s, no se trata solo de lo que vendemos, sino de cómo servimos. Estamos comprometidos con la calidad, la consistencia y construir conexiones duraderas con las personas que pasan por nuestras puertas. Ven en cualquier momento para experimentar un gran servicio, un ambiente acogedor y una tienda de barrio que realmente se siente como en casa.',
      'reviews.title':'Lo que la gente dice',
      'merch.title':'Merch','merch.lead':'Consigue un recuerdo o un regalo — muestra tu amor por Gerry\'s.',
      'contact.title':'Contáctanos','contact.formTitle':'Envíanos un mensaje','contact.name':'Nombre','contact.email':'Correo electrónico','contact.message':'Mensaje','contact.send':'Enviar'
    }
  };

  function applyTranslations(lang){
    const map = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(map[key]) el.textContent = map[key];
    });
    // labels with data-i18n-label (for <label>)
    document.querySelectorAll('[data-i18n-label]').forEach(el=>{
      const key = el.getAttribute('data-i18n-label');
      if(map[key]) el.firstChild.textContent = map[key];
    });
  }

  // init language from storage
  const initial = localStorage.getItem(LANG_KEY) || 'en';
  if(langSelect){
    langSelect.value = initial;
    applyTranslations(initial);
    langSelect.addEventListener('change', (e)=>{
      const v = e.target.value;
      localStorage.setItem(LANG_KEY, v);
      applyTranslations(v);
    });
  }

  // Visit & Hours modal behavior
  const visitBtn = document.getElementById('visit-btn');
  const visitModal = document.getElementById('visit-modal');
  const modalClose = visitModal ? visitModal.querySelector('.modal-close') : null;

  function closeVisitModal(){
    if(visitModal) visitModal.classList.remove('open');
  }
  function openVisitModal(){
    if(visitModal) visitModal.classList.add('open');
  }

  if(visitBtn && visitModal){
    visitBtn.addEventListener('click', openVisitModal);
    if(modalClose) modalClose.addEventListener('click', closeVisitModal);
    // clicking backdrop closes
    visitModal.addEventListener('click', (e)=>{ if(e.target === visitModal || e.target.dataset.close !== undefined) closeVisitModal(); });
    // close on ESC
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeVisitModal(); });
  }

});
