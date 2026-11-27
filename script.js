/* =========================================================
   Conteúdo (PT / EN / ES)
   ========================================================= */
const I18N = {
  pt: {
    note: 'disponível para projetos remotos',
    'nav.about': 'Sobre', 'nav.do': 'O que eu faço', 'nav.path': 'Trajetória', 'nav.tech': 'Tecnologias', 'nav.contact': 'Contato',
    'hero.hello': 'Olá! Eu sou', 'hero.tags': 'operações · ti · tradução · 4 idiomas',
    'hero.role1': 'OPERAÇÕES', 'hero.role2': 'DIGITAIS & TI',
    'about.eyebrow': 'Sobre mim',
    'about.text': 'Líder dedicado e motivado, com experiência em <em>gestão de projetos</em>, P&amp;D, suporte de TI, operações online e tradução, sempre em ambientes <em>multiculturais</em>, resolvendo problemas com agilidade e entregando uma ótima experiência ao cliente.',
    'stats.years': 'anos de experiência', 'stats.countries': 'países de atuação', 'stats.langs': 'idiomas', 'stats.users': 'usuários atendidos',
    'do.t1': 'O', 'do.t2': 'QUE', 'do.t3': 'EU', 'do.t4': 'FAÇO',
    'acc.desc': 'Descrição', 'acc.skills': 'Skills & ferramentas',
    'path.work': 'Experiência profissional', 'path.edu': 'Formação acadêmica',
    'tech.title': 'MINHAS TECNOLOGIAS', 'tech.sub': 'Stack & ferramentas',
    'langs.eyebrow': 'Idiomas', 'langs.sub': 'Comunicação nativa em três idiomas, e o alemão a caminho.',
    'contact.script': 'bora trabalhar junto?', 'contact.title': 'VAMOS CONVERSAR',
    'contact.text': 'Oportunidades, projetos, suporte técnico, operações digitais, tradução ou colaboração internacional.',
    'contact.btn': 'Enviar e-mail',
    'form.title': 'Enviar mensagem', 'form.name': 'Nome', 'form.msg': 'Mensagem', 'form.cancel': 'Cancelar', 'form.send': 'Enviar mensagem',
    'form.sending': 'Enviando...', 'form.ok': 'Mensagem enviada com sucesso!', 'form.err': 'Não foi possível enviar a mensagem. Tente novamente.',
    'form.empty': 'Preencha todos os campos antes de enviar.', 'form.off': 'O envio não está disponível no momento.',
    present: 'atual',
    countries: [['BR', 'Brasil'], ['AR', 'Argentina'], ['DE', 'Alemanha'], ['UK', 'Inglaterra'], ['US', 'EUA']],
    areas: [
      ['Operações digitais & e-commerce', 'Gestão de operações online, marketing digital, vendas e campanhas, com análise de desempenho e melhoria contínua das plataformas de e-commerce.', ['E-commerce', 'Marketing digital', 'Analytics', 'Gestão de parceiros']],
      ['Suporte de TI & Service Desk', 'Suporte para mais de 300 usuários: diagnóstico de rede, contas, acessos e dados sensíveis, com atendimento padronizado e foco na experiência.', ['Active Directory', 'Azure', 'Intune', 'Exchange', 'Office 365', 'Freshdesk']],
      ['Infraestrutura & servidores', 'Hospedagem e manutenção de servidores Linux, bancos MySQL, acesso remoto, nuvem, upgrades de hardware e consultoria de compras.', ['Linux', 'MySQL', 'FTP', 'Cloud', 'Hardware']],
      ['Tradução & localização', 'Legendas, artigos e conteúdo técnico entre português, inglês e espanhol, para empresas como Lionsgate, Appen e Zoo Digital.', ['PT ↔ EN', 'PT ↔ ES', 'EN ↔ ES', 'Legendagem']],
    ],
    work: [
      ['Diretor de Operações Online', 'Artesian Fusion Mineral Water', 'Remoto · Lewiston, Idaho, EUA', '2022', null, ['Gestão de operações online e crescimento da empresa.', 'Supervisão de marketing digital, vendas, campanhas e promoções.', 'Análises de desempenho e melhorias no e-commerce.', 'Relacionamento com clientes e parceiros internacionais.']],
      ['Especialista de Suporte ao Cliente', 'UENI', 'Londres, Inglaterra', '2022', '2022', ['Apoio técnico-operacional para clientes colocarem seus negócios online.', 'Onboarding, atendimento e padronização de processos.', 'Google Suite, Freshdesk e ferramentas de suporte.']],
      ['Especialista em Service Desk', 'RWS Moravia', 'Rosário, Santa Fé, Argentina', '2021', '2022', ['Suporte para mais de 300 usuários.', 'Diagnóstico de rede, reconfigurações e suporte técnico.', 'Active Directory, Azure, Intune, Exchange, Office 365 e scripts.']],
      ['Gerente de TI', 'Xphere', 'São Paulo, Brasil', '2020', '2021', ['P&D de produtos inovadores.', 'VR/streaming com Unity; captação, codificação e operação de vídeo.', 'Reuniões com clientes, investidores e negociações.']],
      ['Tradutor', 'Freelancer', 'Rosário, Argentina', '2019', '2020', ['Tradução de legendas e artigos (Lionsgate, Appen, Zoo Digital).', 'Pares EN/ES, PT/ES e PT/EN.', 'Localização de conteúdo para diferentes mercados.']],
      ['Técnico de TI', 'Freelancer', 'Brasil e Argentina', '2016', null, ['Programação de servidores e atualização de hardware.', 'Consultoria de compras.', 'Suporte técnico remoto e presencial.']],
      ['Proprietário de servidor de jogos', 'Trabalho autônomo', 'Brasil e Argentina', '2015', null, ['Hospedagem e manutenção de servidores.', 'Administração Linux, acesso remoto, FTP e MySQL.', 'Gerenciamento em nuvem, faturamento e manutenção contínua.']],
      ['Pesquisador', 'ACT Sistemas', 'São Miguel do Oeste, SC', '2015', '2015', ['P&D de software de controle de fumaça em parceria com o IF.', 'Desenvolvimento Android e banco de dados.', 'Tradução técnica, feedback internacional e treinamentos.']],
      ['Beta Tester', 'Freelancer', 'Brasil e Argentina', '2012', '2021', ['Testes alpha/beta para Bethesda, Bohemia e Indie Stone.', 'Relatórios de QA e identificação de problemas.', 'Trabalho sob NDA com dados sensíveis.']],
    ],
    edu: [
      ['Ciências da Computação', 'UNOESC', '', '2023', null, ['Graduação em andamento.']],
      ['Medicina', 'Universidad Interamericana', 'Argentina', '2016', '2022', ['Formação em ambiente internacional, em espanhol.']],
      ['Técnico em Informática', 'SENAI', '', '2011', '2012', ['Base técnica em hardware, redes e programação.']],
    ],
    tech: [
      ['Microsoft & cloud', ['Azure', 'Active Directory', 'Intune', 'Exchange', 'Office 365']],
      ['Infra & servidores', ['Linux', 'MySQL', 'FTP', 'Acesso remoto', 'Hardware']],
      ['Suporte & produtividade', ['Freshdesk', 'Google Suite', 'Scripts', 'Service Desk', 'QA']],
      ['Desenvolvimento & mídia', ['Unity', 'Android', 'VR', 'Streaming', 'Vídeo']],
    ],
    langs: [['Português', 'nativo', 100], ['Inglês', 'nativo', 100], ['Espanhol', 'nativo', 100], ['Alemão', 'básico', 35]],
  },

  en: {
    note: 'available for remote projects',
    'nav.about': 'About', 'nav.do': 'What I do', 'nav.path': 'Journey', 'nav.tech': 'Tech', 'nav.contact': 'Contact',
    'hero.hello': "Hi! I'm", 'hero.tags': 'operations · it · translation · 4 languages',
    'hero.role1': 'DIGITAL', 'hero.role2': 'OPERATIONS & IT',
    'about.eyebrow': 'About me',
    'about.text': 'A dedicated, driven leader with experience in <em>project management</em>, R&amp;D, IT support, online operations and translation, always in <em>multicultural</em> teams, solving problems fast and delivering a great customer experience.',
    'stats.years': 'years of experience', 'stats.countries': 'countries worked in', 'stats.langs': 'languages', 'stats.users': 'users supported',
    'do.t1': 'WHAT', 'do.t2': 'I', 'do.t3': '', 'do.t4': 'DO',
    'acc.desc': 'Description', 'acc.skills': 'Skills & tools',
    'path.work': 'Work experience', 'path.edu': 'Education',
    'tech.title': 'MY TECH STACK', 'tech.sub': 'Stack & tools',
    'langs.eyebrow': 'Languages', 'langs.sub': 'Native in three languages, with German on the way.',
    'contact.script': 'shall we work together?', 'contact.title': "LET'S TALK",
    'contact.text': 'Opportunities, projects, tech support, digital operations, translation or international collaboration.',
    'contact.btn': 'Send an email',
    'form.title': 'Send a message', 'form.name': 'Name', 'form.msg': 'Message', 'form.cancel': 'Cancel', 'form.send': 'Send message',
    'form.sending': 'Sending...', 'form.ok': 'Message sent!', 'form.err': "Couldn't send the message. Please try again.",
    'form.empty': 'Please fill in every field.', 'form.off': 'Sending is unavailable right now.',
    present: 'now',
    countries: [['BR', 'Brazil'], ['AR', 'Argentina'], ['DE', 'Germany'], ['UK', 'England'], ['US', 'USA']],
    areas: [
      ['Digital operations & e-commerce', 'Running online operations, digital marketing, sales and campaigns, with performance analysis and continuous improvement of e-commerce platforms.', ['E-commerce', 'Digital marketing', 'Analytics', 'Partner management']],
      ['IT support & service desk', 'Support for 300+ users: network diagnostics, accounts, access and sensitive data, with standardised, customer-focused service.', ['Active Directory', 'Azure', 'Intune', 'Exchange', 'Office 365', 'Freshdesk']],
      ['Infrastructure & servers', 'Hosting and maintaining Linux servers, MySQL databases, remote access, cloud, hardware upgrades and purchasing advice.', ['Linux', 'MySQL', 'FTP', 'Cloud', 'Hardware']],
      ['Translation & localisation', 'Subtitles, articles and technical content across Portuguese, English and Spanish, for companies like Lionsgate, Appen and Zoo Digital.', ['PT ↔ EN', 'PT ↔ ES', 'EN ↔ ES', 'Subtitling']],
    ],
    work: [
      ['Online Operations Director', 'Artesian Fusion Mineral Water', 'Remote · Lewiston, Idaho, USA', '2022', null, ['Ran online operations and company growth.', 'Oversaw digital marketing, sales, campaigns and promotions.', 'Performance analysis and e-commerce improvements.', 'Relationships with international clients and partners.']],
      ['Customer Support Specialist', 'UENI', 'London, England', '2022', '2022', ['Hands-on support helping clients get their businesses online.', 'Onboarding, customer service and process standardisation.', 'Google Suite, Freshdesk and support tooling.']],
      ['Service Desk Specialist', 'RWS Moravia', 'Rosario, Santa Fe, Argentina', '2021', '2022', ['Support for 300+ users.', 'Network diagnostics, reconfiguration and tech support.', 'Active Directory, Azure, Intune, Exchange, Office 365 and scripting.']],
      ['IT Manager', 'Xphere', 'São Paulo, Brazil', '2020', '2021', ['R&D of innovative products.', 'VR/streaming with Unity; video capture, encoding and operation.', 'Meetings and negotiations with clients and investors.']],
      ['Translator', 'Freelance', 'Rosario, Argentina', '2019', '2020', ['Subtitle and article translation (Lionsgate, Appen, Zoo Digital).', 'EN/ES, PT/ES and PT/EN pairs.', 'Content localisation for different markets.']],
      ['IT Technician', 'Freelance', 'Brazil & Argentina', '2016', null, ['Server programming and hardware upgrades.', 'Purchasing advice.', 'Remote and on-site tech support.']],
      ['Game Server Owner', 'Self-employed', 'Brazil & Argentina', '2015', null, ['Server hosting and maintenance.', 'Linux administration, remote access, FTP and MySQL.', 'Cloud management, billing and ongoing upkeep.']],
      ['Researcher', 'ACT Sistemas', 'São Miguel do Oeste, Brazil', '2015', '2015', ['R&D of smoke-control software in partnership with IF.', 'Android development and databases.', 'Technical translation, international feedback and training.']],
      ['Beta Tester', 'Freelance', 'Brazil & Argentina', '2012', '2021', ['Alpha/beta testing for Bethesda, Bohemia and Indie Stone.', 'QA reports and issue tracking.', 'Work under NDA with sensitive data.']],
    ],
    edu: [
      ['Computer Science', 'UNOESC', '', '2023', null, ['Degree in progress.']],
      ['Medicine', 'Universidad Interamericana', 'Argentina', '2016', '2022', ['Studied in an international setting, in Spanish.']],
      ['IT Technician', 'SENAI', '', '2011', '2012', ['Technical grounding in hardware, networking and programming.']],
    ],
    tech: [
      ['Microsoft & cloud', ['Azure', 'Active Directory', 'Intune', 'Exchange', 'Office 365']],
      ['Infra & servers', ['Linux', 'MySQL', 'FTP', 'Remote access', 'Hardware']],
      ['Support & productivity', ['Freshdesk', 'Google Suite', 'Scripts', 'Service Desk', 'QA']],
      ['Development & media', ['Unity', 'Android', 'VR', 'Streaming', 'Video']],
    ],
    langs: [['Portuguese', 'native', 100], ['English', 'native', 100], ['Spanish', 'native', 100], ['German', 'basic', 35]],
  },

  es: {
    note: 'disponible para proyectos remotos',
    'nav.about': 'Sobre mí', 'nav.do': 'Qué hago', 'nav.path': 'Trayectoria', 'nav.tech': 'Tecnologías', 'nav.contact': 'Contacto',
    'hero.hello': '¡Hola! Soy', 'hero.tags': 'operaciones · ti · traducción · 4 idiomas',
    'hero.role1': 'OPERACIONES', 'hero.role2': 'DIGITALES & TI',
    'about.eyebrow': 'Sobre mí',
    'about.text': 'Líder dedicado y motivado, con experiencia en <em>gestión de proyectos</em>, I+D, soporte de TI, operaciones online y traducción, siempre en entornos <em>multiculturales</em>, resolviendo problemas con agilidad y ofreciendo una excelente experiencia al cliente.',
    'stats.years': 'años de experiencia', 'stats.countries': 'países de trabajo', 'stats.langs': 'idiomas', 'stats.users': 'usuarios atendidos',
    'do.t1': 'LO', 'do.t2': 'QUE', 'do.t3': '', 'do.t4': 'HAGO',
    'acc.desc': 'Descripción', 'acc.skills': 'Skills & herramientas',
    'path.work': 'Experiencia profesional', 'path.edu': 'Formación académica',
    'tech.title': 'MIS TECNOLOGÍAS', 'tech.sub': 'Stack & herramientas',
    'langs.eyebrow': 'Idiomas', 'langs.sub': 'Nativo en tres idiomas, y el alemán en camino.',
    'contact.script': '¿trabajamos juntos?', 'contact.title': 'HABLEMOS',
    'contact.text': 'Oportunidades, proyectos, soporte técnico, operaciones digitales, traducción o colaboración internacional.',
    'contact.btn': 'Enviar e-mail',
    'form.title': 'Enviar mensaje', 'form.name': 'Nombre', 'form.msg': 'Mensaje', 'form.cancel': 'Cancelar', 'form.send': 'Enviar mensaje',
    'form.sending': 'Enviando...', 'form.ok': '¡Mensaje enviado!', 'form.err': 'No se pudo enviar el mensaje. Inténtalo de nuevo.',
    'form.empty': 'Completa todos los campos.', 'form.off': 'El envío no está disponible en este momento.',
    present: 'actual',
    countries: [['BR', 'Brasil'], ['AR', 'Argentina'], ['DE', 'Alemania'], ['UK', 'Inglaterra'], ['US', 'EE. UU.']],
    areas: [
      ['Operaciones digitales & e-commerce', 'Gestión de operaciones online, marketing digital, ventas y campañas, con análisis de rendimiento y mejora continua de las plataformas de e-commerce.', ['E-commerce', 'Marketing digital', 'Analytics', 'Gestión de socios']],
      ['Soporte de TI & service desk', 'Soporte a más de 300 usuarios: diagnóstico de red, cuentas, accesos y datos sensibles, con atención estandarizada y foco en la experiencia.', ['Active Directory', 'Azure', 'Intune', 'Exchange', 'Office 365', 'Freshdesk']],
      ['Infraestructura & servidores', 'Alojamiento y mantenimiento de servidores Linux, bases MySQL, acceso remoto, nube, mejoras de hardware y asesoría de compras.', ['Linux', 'MySQL', 'FTP', 'Cloud', 'Hardware']],
      ['Traducción & localización', 'Subtítulos, artículos y contenido técnico entre portugués, inglés y español, para empresas como Lionsgate, Appen y Zoo Digital.', ['PT ↔ EN', 'PT ↔ ES', 'EN ↔ ES', 'Subtitulado']],
    ],
    work: [
      ['Director de Operaciones Online', 'Artesian Fusion Mineral Water', 'Remoto · Lewiston, Idaho, EE. UU.', '2022', null, ['Gestión de operaciones online y crecimiento de la empresa.', 'Supervisión de marketing digital, ventas, campañas y promociones.', 'Análisis de rendimiento y mejoras en el e-commerce.', 'Relación con clientes y socios internacionales.']],
      ['Especialista de Atención al Cliente', 'UENI', 'Londres, Inglaterra', '2022', '2022', ['Apoyo técnico-operativo para que los clientes lleven su negocio online.', 'Onboarding, atención y estandarización de procesos.', 'Google Suite, Freshdesk y herramientas de soporte.']],
      ['Especialista en Service Desk', 'RWS Moravia', 'Rosario, Santa Fe, Argentina', '2021', '2022', ['Soporte a más de 300 usuarios.', 'Diagnóstico de red, reconfiguraciones y soporte técnico.', 'Active Directory, Azure, Intune, Exchange, Office 365 y scripts.']],
      ['Gerente de TI', 'Xphere', 'São Paulo, Brasil', '2020', '2021', ['I+D de productos innovadores.', 'VR/streaming con Unity; captura, codificación y operación de video.', 'Reuniones y negociaciones con clientes e inversores.']],
      ['Traductor', 'Freelance', 'Rosario, Argentina', '2019', '2020', ['Traducción de subtítulos y artículos (Lionsgate, Appen, Zoo Digital).', 'Pares EN/ES, PT/ES y PT/EN.', 'Localización de contenido para distintos mercados.']],
      ['Técnico de TI', 'Freelance', 'Brasil y Argentina', '2016', null, ['Programación de servidores y actualización de hardware.', 'Asesoría de compras.', 'Soporte técnico remoto y presencial.']],
      ['Propietario de servidor de juegos', 'Trabajo autónomo', 'Brasil y Argentina', '2015', null, ['Alojamiento y mantenimiento de servidores.', 'Administración Linux, acceso remoto, FTP y MySQL.', 'Gestión en la nube, facturación y mantenimiento continuo.']],
      ['Investigador', 'ACT Sistemas', 'São Miguel do Oeste, Brasil', '2015', '2015', ['I+D de software de control de humo junto al IF.', 'Desarrollo Android y bases de datos.', 'Traducción técnica, feedback internacional y capacitaciones.']],
      ['Beta Tester', 'Freelance', 'Brasil y Argentina', '2012', '2021', ['Pruebas alfa/beta para Bethesda, Bohemia e Indie Stone.', 'Reportes de QA e identificación de problemas.', 'Trabajo bajo NDA con datos sensibles.']],
    ],
    edu: [
      ['Ciencias de la Computación', 'UNOESC', '', '2023', null, ['Carrera en curso.']],
      ['Medicina', 'Universidad Interamericana', 'Argentina', '2016', '2022', ['Formación en entorno internacional, en español.']],
      ['Técnico en Informática', 'SENAI', '', '2011', '2012', ['Base técnica en hardware, redes y programación.']],
    ],
    tech: [
      ['Microsoft & cloud', ['Azure', 'Active Directory', 'Intune', 'Exchange', 'Office 365']],
      ['Infra & servidores', ['Linux', 'MySQL', 'FTP', 'Acceso remoto', 'Hardware']],
      ['Soporte & productividad', ['Freshdesk', 'Google Suite', 'Scripts', 'Service Desk', 'QA']],
      ['Desarrollo & medios', ['Unity', 'Android', 'VR', 'Streaming', 'Video']],
    ],
    langs: [['Portugués', 'nativo', 100], ['Inglés', 'nativo', 100], ['Español', 'nativo', 100], ['Alemán', 'básico', 35]],
  },
};

/* Monogramas dos ícones de tecnologia */
const MONO = {
  Azure: 'Az', 'Active Directory': 'AD', Intune: 'In', Exchange: 'Ex', 'Office 365': 'O365',
  Linux: 'Lx', MySQL: 'SQL', FTP: 'FTP', 'Acesso remoto': 'RDP', 'Remote access': 'RDP', 'Acceso remoto': 'RDP', Hardware: 'HW',
  Freshdesk: 'Fd', 'Google Suite': 'G', Scripts: '>_', 'Service Desk': 'SD', QA: 'QA',
  Unity: 'U', Android: 'An', VR: 'VR', Streaming: '▶', 'Vídeo': '●', Video: '●',
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let lang = localStorage.getItem('lang') || 'pt';
let openArea = 0;

/* =========================================================
   Renderização
   ========================================================= */
function render() {
  const t = I18N[lang];
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es' }[lang];

  $$('[data-i18n]').forEach((el) => { el.textContent = t[el.dataset.i18n] ?? el.textContent; });
  $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t[el.dataset.i18nHtml]; });
  $$('.lang button').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));

  $('#countries').innerHTML = t.countries.map(([c, n]) => `<li><b>${c}</b>${esc(n)}</li>`).join('');

  $('#accordion').innerHTML = t.areas.map(([title, desc, chips], i) => `
    <div class="acc${i === openArea ? ' open' : ''}">
      <button type="button" class="acc__head" aria-expanded="${i === openArea}">
        <h3>${esc(title)}</h3>
        <span class="acc__icon"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg></span>
      </button>
      <div class="acc__body"><div class="acc__inner">
        <p class="acc__label">${esc(t['acc.desc'])}</p>
        <p class="desc">${esc(desc)}</p>
        <p class="acc__label">${esc(t['acc.skills'])}</p>
        <div class="chips">${chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
      </div></div>
    </div>`).join('');

  const row = ([role, company, place, from, to, items]) => `
    <div class="trow">
      <div>
        <h3>${esc(role)}</h3>
        <p class="company">${esc(company)}</p>
        ${place ? `<p class="place">${esc(place)}</p>` : ''}
      </div>
      <p class="years">${from}${to === from ? '' : ` –<br>${to ?? esc(t.present)}`}</p>
      <span class="sp"></span>
      <ul class="what">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`;
  $('#workList').innerHTML = t.work.map(row).join('');
  $('#eduList').innerHTML = t.edu.map(row).join('');

  $('#techGrid').innerHTML = t.tech.map(([group, items]) => `
    <div class="tgroup reveal in">
      <h4>${esc(group)}</h4>
      <ul>${items.map((n) => `<li><span>${esc(MONO[n] || n.slice(0, 2))}</span>${esc(n)}</li>`).join('')}</ul>
    </div>`).join('');

  $('#langGrid').innerHTML = t.langs.map(([n, lvl, pct]) => `
    <div class="lng in" style="--w:${pct}%">
      <p>${esc(n)}</p>
      <strong>${pct}<small>%</small></strong>
      <p>${esc(lvl)}</p>
      <div class="bar"><span></span></div>
    </div>`).join('');

  updateTimeline();
}

/* Accordion */
$('#accordion').addEventListener('click', (e) => {
  const head = e.target.closest('.acc__head');
  if (!head) return;
  const items = $$('.acc', $('#accordion'));
  const idx = items.indexOf(head.parentElement);
  openArea = openArea === idx ? -1 : idx;
  items.forEach((el, i) => {
    el.classList.toggle('open', i === openArea);
    $('.acc__head', el).setAttribute('aria-expanded', i === openArea);
  });
});

/* Idioma */
$$('.lang button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang;
  localStorage.setItem('lang', lang);
  render();
}));

/* Tema */
const savedTheme = localStorage.getItem('theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
$('#themeToggle').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

/* =========================================================
   Scroll: reveal, contadores, timeline, menu ativo
   ========================================================= */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    $$('[data-count]', en.target).forEach(countUp);
    revealObs.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$('.reveal').forEach((el) => revealObs.observe(el));

function countUp(el) {
  const end = +el.dataset.count;
  const start = performance.now();
  const dur = 1400;
  const step = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function updateTimeline() {
  const tl = $('#timeline');
  if (!tl) return;
  const rect = tl.getBoundingClientRect();
  const focus = window.innerHeight * 0.55;
  const progress = Math.max(0, Math.min(rect.height, focus - rect.top));
  $('.timeline__fill', tl).style.height = `${progress}px`;
  $('.timeline__dot', tl).style.top = `${progress}px`;
  $$('.trow', tl).forEach((r) => {
    const b = r.getBoundingClientRect();
    r.classList.toggle('active', b.top < focus + 60 && b.bottom > focus - 160);
  });
}

const sections = $$('main section[id]');
const navLinks = $$('.nav a');
function updateNav() {
  const y = window.innerHeight * 0.4;
  let current = '';
  sections.forEach((s) => { if (s.getBoundingClientRect().top <= y) current = s.id; });
  const map = { idiomas: 'tecnologias' };
  current = map[current] || current;
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { updateTimeline(); updateNav(); ticking = false; });
}, { passive: true });
window.addEventListener('resize', updateTimeline);

/* =========================================================
   Modal de contato (EmailJS)
   ========================================================= */
const contactModal = $('#contactModal');
const contactForm = $('#contactForm');
const submitBtn = $('#submitContactForm');

function openModal() { contactModal.classList.add('open'); document.body.style.overflow = 'hidden'; $('#contactName').focus(); }
function closeModal() { contactModal.classList.remove('open'); document.body.style.overflow = ''; }

$$('.js-open-contact').forEach((b) => b.addEventListener('click', openModal));
$('#closeContactModal').addEventListener('click', closeModal);
$('#cancelContactForm').addEventListener('click', closeModal);
contactModal.addEventListener('click', (e) => { if (e.target === contactModal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && contactModal.classList.contains('open')) closeModal(); });

const EMAILJS_PUBLIC_KEY = 'APPl2cW5_E4IfksqH';
const EMAILJS_SERVICE_ID = 'service_4pde1xf';
const EMAILJS_TEMPLATE_ID = 'template_2aehuco';
if (window.emailjs) emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const t = I18N[lang];
  if (!window.emailjs) { alert(t['form.off']); return; }

  const nome = contactForm.elements.nome.value.trim();
  const email = contactForm.elements.email.value.trim();
  const mensagem = contactForm.elements.mensagem.value.trim();
  if (!nome || !email || !mensagem) { alert(t['form.empty']); return; }

  submitBtn.disabled = true;
  submitBtn.textContent = t['form.sending'];
  try {
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, { nome, email, mensagem }, { publicKey: EMAILJS_PUBLIC_KEY });
    contactForm.reset();
    closeModal();
    alert(t['form.ok']);
  } catch (err) {
    console.error(err);
    alert(t['form.err']);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = t['form.send'];
  }
});

$('#year').textContent = new Date().getFullYear();
render();
updateNav();
