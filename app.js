const state = {
  playerName: 'Iria Lumbre',
  playerEmail: 'iria.lumbre@correo.es',
  campaignTitle: 'Las cenizas de Valdoria',
  campaignSystem: 'Sistema propio · d20',
  campaignDescription: 'Una estrella ha caído sobre el bosque de Valdoria. El pueblo necesita un grupo dispuesto a descubrir qué ha despertado bajo las ruinas.',
  characterName: 'Iria Lumbre',
  characterClass: 'Exploradora',
  characterSpecies: 'Elfa del bosque',
  notes: [],
  chat: [],
  lastRoll: null,
  mapPosition: { row: 7, col: 9 },
  movementPoints: 5,
  maxMovementPoints: 5,
  activeMapId: 'cripta'
};

const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const firstName = () => state.playerName.trim().split(/\s+/)[0] || 'Aventurero';
const avatar = (initials, tone = '') => `<span class="avatar ${tone}" aria-hidden="true">${escapeHtml(initials)}</span>`;

function productNavItem(id, label, glyph, active) {
  return `<button type="button" class="${active === id ? 'active' : ''}" data-go="${id}"><span class="nav-glyph" aria-hidden="true">${glyph}</span>${label}</button>`;
}

function appShell(active, section, content) {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  return `
    <div class="member-shell">
      <aside class="product-sidebar" aria-label="Navegación de RolLinea">
        <a class="product-logo" href="#inicio" data-go="dashboard"><span class="product-logo-mark">R</span>RolLinea</a>
        <div class="workspace-switch">
          <span class="workspace-icon" aria-hidden="true">✦</span>
          <span class="workspace-copy"><small>Tu espacio</small><strong>La mesa de ${escapeHtml(firstName())}</strong></span>
          <span class="workspace-chevron" aria-hidden="true">⌄</span>
        </div>
        <nav class="product-nav" aria-label="Menú principal">
          <p class="product-nav-label">Jugar</p>
          ${productNavItem('dashboard', 'Mis campañas', '▦', active)}
          ${productNavItem('discover', 'Descubrir partidas', '⌕', active)}
          ${productNavItem('joinCampaign', 'Unirme con código', '＋', active)}
          ${productNavItem('journal', 'Diario compartido', '▤', active)}
        </nav>
        <div class="sidebar-campaign">
          <span class="side-label">En curso</span>
          <strong>${escapeHtml(state.campaignTitle)}</strong>
          <small>Próxima sesión · jue. 3 dic, 19:30</small>
          <div class="side-progress" aria-label="Campaña en curso"><span></span></div>
        </div>
        <button class="sidebar-profile" type="button" data-go="profile">
          ${avatar(initials)}
          <span class="sidebar-profile-copy"><strong>${escapeHtml(state.playerName)}</strong><small>Ver perfil</small></span>
          <span class="profile-caret" aria-hidden="true">···</span>
        </button>
      </aside>
      <div class="app-content">
        <header class="app-topbar">
          <div class="breadcrumbs"><span>RolLinea</span><span class="breadcrumb-separator">/</span><strong>${escapeHtml(section)}</strong></div>
          <div class="topbar-actions">
            <button class="topbar-icon" type="button" aria-label="Avisos" data-toast="No tienes avisos nuevos.">♧<i class="notification-dot"></i></button>
            <button class="topbar-user" type="button" data-go="profile" aria-label="Abrir perfil de ${escapeHtml(state.playerName)}">${avatar(initials)}<span>${escapeHtml(firstName())}</span><span aria-hidden="true">⌄</span></button>
          </div>
        </header>
        <div class="app-page">${content}</div>
      </div>
    </div>`;
}

function welcomeScreen() {
  return `
    <section class="welcome-screen">
      <header class="welcome-top">
        <a class="welcome-logo" href="#bienvenida" data-go="welcome"><span class="product-logo-mark">R</span>RolLinea</a>
        <div class="welcome-top-actions"><a href="#como-funciona" data-toast="Crea una mesa, invita a tu grupo y empezad a jugar.">Cómo funciona</a><a href="#login" data-go="login">Ya tengo cuenta</a></div>
      </header>
      <div class="welcome-grid">
        <div class="welcome-copy">
          <span class="welcome-overline">✦ &nbsp;LA POSADA DE LAS AVENTURAS</span>
          <h1>La mesa de rol<br><em>viaja contigo.</em></h1>
          <p>Una mesa online sencilla para seguir las aventuras con tus amigos, aunque cada uno esté en una ciudad distinta. Cread la partida, tirad los dados y contad la historia juntos.</p>
          <div class="welcome-actions"><button class="ui-btn primary" type="button" data-go="login">Entrar a mi mesa <span aria-hidden="true">→</span></button><button class="ui-btn ghost" type="button" data-go="register">Crear cuenta gratis</button></div>
          <div class="welcome-proof"><div class="proof-item"><strong>1 mesa</strong><span>para todo el grupo</span></div><div class="proof-item"><strong>d20</strong><span>y reglas sencillas</span></div><div class="proof-item"><strong>Sin instalar</strong><span>abre y juega</span></div></div>
        </div>
        <div class="welcome-art" aria-label="Ilustración de una campaña de fantasía">
          <div class="art-halo"></div>
          <div class="art-board">
            <div class="art-board-head"><span>MAPA DE CAMPAÑA</span><strong>VALDORIA · CAPÍTULO I</strong></div>
            <div class="map-contour"><span class="map-river"></span><i class="map-spot spot-one"></i><i class="map-spot spot-two"></i><i class="map-spot spot-three"></i><span class="map-label label-one">Robledal Gris</span><span class="map-label label-two">Ruinas del Alba</span><span class="map-label label-three">Paso Norte</span></div>
            <div class="art-bottom"><div class="art-party"><div class="avatar-stack">${avatar('IL')}${avatar('TN','mint')}${avatar('MR','gold')}${avatar('＋','rose')}</div><span>4 aventureros listos</span></div><span class="d20-token">20</span></div>
          </div>
          <div class="art-float float-session"><span>PRÓXIMA SESIÓN</span><strong>Jue. 3 dic · 19:30</strong></div>
          <div class="art-float float-roll"><span class="roll-dot">17</span><span>Una tirada<br><strong>cambia la historia</strong></span></div>
        </div>
      </div>
      <footer class="welcome-bottom"><span><strong>RolLinea</strong> · rol de mesa, en cualquier mesa.</span><span>Un prototipo de proyecto · 2026</span></footer>
    </section>`;
}

function accessAside(mode) {
  const isRegister = mode === 'register';
  return `<aside class="auth-aside">
    <a class="welcome-logo" href="#bienvenida" data-go="welcome"><span class="product-logo-mark">R</span>RolLinea</a>
    <div class="auth-aside-copy"><span class="mini-kicker">${isRegister ? 'TU PRÓXIMA AVENTURA' : 'QUÉ BUENO TENERTE DE VUELTA'}</span><h2>${isRegister ? 'Una historia nueva empieza aquí.' : 'Tu grupo te está esperando.'}</h2><p>${isRegister ? 'Crea tu espacio de juego e invita a tus amigos. En pocos minutos tendréis vuestra primera mesa lista.' : 'Entra en tu espacio, revisa la próxima sesión y vuelve al punto exacto donde quedó la historia.'}
      </p><div class="auth-quote"><p>«La puerta de la torre se abre. ¿Quién se atreve a cruzarla?»</p><span>— Diario de la campaña, capítulo 2</span></div></div>
    <span class="auth-aside-foot">Una mesa compartida, estéis donde estéis.</span>
  </aside>`;
}

function loginScreen() {
  return `<section class="auth-screen">${accessAside('login')}<div class="auth-main"><div class="auth-card">
    <p class="eyebrow-ui">ACCESO A TU CUENTA</p><h1>Iniciar sesión</h1><p>Continúa la aventura con tu grupo.</p>
    <form id="loginForm" class="auth-fields">
      <div class="field auth-field"><label for="loginEmail">Correo electrónico</label><input id="loginEmail" name="email" type="email" autocomplete="email" value="iria.lumbre@correo.es" required></div>
      <div class="field auth-field"><label for="loginPassword">Contraseña</label><input id="loginPassword" name="password" type="password" autocomplete="current-password" value="aventura2026" required></div>
      <div class="auth-meta"><label><input type="checkbox" checked> Recordarme</label><a href="#recuperar" data-toast="En la aplicación real enviaríamos un enlace para restablecerla.">¿Has olvidado la contraseña?</a></div>
      <button class="ui-btn primary full" type="submit">Entrar en RolLinea <span aria-hidden="true">→</span></button>
    </form>
    <div class="auth-separator">o</div>
    <div class="auth-switch">¿Aún no tienes cuenta? <button type="button" data-go="register">Crear una cuenta</button></div>
    <p class="auth-fine">Al continuar aceptas las normas de convivencia de RolLinea. Esta maqueta no envía ni guarda tus datos.</p>
  </div></div></section>`;
}

function registerScreen() {
  return `<section class="auth-screen">${accessAside('register')}<div class="auth-main"><div class="auth-card">
    <p class="eyebrow-ui">EMPIEZA A JUGAR</p><h1>Crear una cuenta</h1><p>Solo necesitas unos datos para preparar tu primera mesa.</p>
    <form id="registerForm" class="auth-fields">
      <div class="field auth-field"><label for="registerName">Nombre para mostrar</label><input id="registerName" name="name" type="text" autocomplete="name" value="Iria Lumbre" required></div>
      <div class="field auth-field"><label for="registerEmail">Correo electrónico</label><input id="registerEmail" name="email" type="email" autocomplete="email" value="iria.lumbre@correo.es" required></div>
      <div class="field auth-field"><label for="registerPassword">Contraseña</label><input id="registerPassword" name="password" type="password" autocomplete="new-password" value="aventura2026" minlength="8" required><span class="field-hint">Al menos 8 caracteres.</span></div>
      <div class="auth-meta"><label><input type="checkbox" required checked> Acepto las normas de convivencia</label></div>
      <button class="ui-btn primary full" type="submit">Crear mi cuenta <span aria-hidden="true">→</span></button>
    </form>
    <div class="auth-switch">¿Ya formas parte de una mesa? <button type="button" data-go="login">Iniciar sesión</button></div>
    <p class="auth-fine">Cuenta de demostración: los datos se quedan en esta vista previa y no se envían a ningún servidor.</p>
  </div></div></section>`;
}

function dashboardScreen() {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  return appShell('dashboard', 'Mis campañas', `
    <div class="dash-welcome"><div><p class="eyebrow-ui">MARTES, 1 DE DICIEMBRE</p><h1>Buenas, ${escapeHtml(firstName())} <span aria-hidden="true">✦</span></h1><p>Tu próxima aventura está a solo una tirada de dados.</p></div><div class="page-heading-actions"><button class="ui-btn secondary" type="button" data-go="joinCampaign">＋ Unirme con código</button><button class="ui-btn primary" type="button" data-go="createCampaign">＋ Nueva campaña</button></div></div>
    <div class="dash-grid"><div class="dash-main-stack">
      <article class="featured-campaign"><div class="featured-top"><span class="featured-kicker">CAMPAÑA DESTACADA · FANTASÍA</span><span class="pill green">En curso</span></div><h2>${escapeHtml(state.campaignTitle)}</h2><p>${escapeHtml(state.campaignDescription)}</p><div class="featured-footer"><div class="featured-meta">${avatarStackMarkup()} &nbsp;4 jugadores · ${escapeHtml(state.campaignSystem)}</div><button class="ui-btn" type="button" data-go="campaignDetail">Abrir campaña <span aria-hidden="true">→</span></button></div></article>
      <article class="card"><div class="card-title-row card-pad" style="padding-bottom:0"><h2>Tus otras mesas</h2><button class="text-link" type="button" data-go="discover">Explorar partidas</button></div><div class="campaign-list-row"><span class="campaign-art-thumb" aria-hidden="true">☾</span><span class="campaign-row-main"><strong>El faro de Bruma</strong><small>Misterio costero · Última sesión hace 5 días</small></span><span class="pill gold">Preparación</span><button class="campaign-row-action" type="button" aria-label="Abrir El faro de Bruma" data-campaign-title="El faro de Bruma" data-campaign-description="Una luz imposible guía a los barcos hacia un faro que lleva veinte años abandonado." data-campaign-system="Reglas ligeras · d20" data-go="campaignDetail">›</button></div></article>
    </div><div class="dash-side-stack">
      <article class="card next-session-card"><div class="card-title-row"><h2>Próxima sesión</h2><span class="pill purple">En 2 días</span></div><div class="session-date"><span class="date-tile"><small>JUE</small><strong>03</strong></span><span class="session-date-copy"><strong>Las cenizas de Valdoria</strong><small>19:30 · Sala online · 4 jugadores</small></span></div><div class="session-card-bottom"><span class="muted" style="font-size:8px">La caída de la estrella</span><button class="text-link" type="button" data-go="lobby">Preparar mesa →</button></div></article>
      <article class="card task-card"><div class="card-title-row"><h2>Antes de jugar</h2><span class="pill gray">2 pasos</span></div><div class="task-row"><span class="task-check">✓</span><span>Revisar la ficha de <strong>${escapeHtml(state.characterName)}</strong></span></div><div class="task-row"><span class="task-check" style="color:#7b7887;background:white;border:1px solid #d7d2e3">·</span><span>Leer las notas de la última sesión</span></div><button class="text-link" type="button" data-go="journal" style="margin:10px 0 0 22px">Abrir diario →</button></article>
      <article class="card task-card"><div class="card-title-row"><h2>Acceso rápido</h2></div><div class="tag-row"><button class="ui-btn soft small" type="button" data-go="characterSheet">♙ Mi ficha</button><button class="ui-btn secondary small" type="button" data-go="discover">⌕ Buscar mesa</button></div></article>
    </div></div>`);
}

function avatarStackMarkup() {
  return `<span class="avatar-stack" aria-label="Iria, Tomás, Mara y Leo">${avatar('IL')}${avatar('TN','mint')}${avatar('MR','gold')}${avatar('LC','rose')}</span>`;
}

function discoverScreen() {
  const cards = [
    { title: 'Sombras bajo el puerto', desc: 'Misterio y secretos en los túneles de una ciudad marinera.', cover: 'tide', icon: '⚓', tag: 'MISTERIO', players: '3/5 plazas', host: 'Nara Vela', system: 'D20 · reglas sencillas', campaign: 'Sombras bajo el puerto', campaignDescription: 'Bajo el puerto de San Telmo se oyen campanas cuando baja la marea. La narradora busca un grupo para investigar el misterio.', campaignSystem: 'D20 · reglas sencillas' },
    { title: 'La ruta del cometa', desc: 'Un viaje de fantasía ligera entre islas que flotan.', cover: 'star', icon: '✧', tag: 'FANTASÍA', players: '2/4 plazas', host: 'Mateo Ríos', system: 'Sistema propio · d20', campaign: 'La ruta del cometa', campaignDescription: 'Una caravana sigue un cometa azul hacia islas suspendidas sobre las nubes.', campaignSystem: 'Sistema propio · d20' },
    { title: 'El bosque que recuerda', desc: 'Exploración y folclore en un bosque lleno de voces.', cover: 'forest', icon: '♧', tag: 'AVENTURA', players: '4/6 plazas', host: 'Lúa Campos', system: 'Reglas ligeras · d20', campaign: 'El bosque que recuerda', campaignDescription: 'Cada árbol guarda una historia y alguien está borrando los nombres de los viajeros.', campaignSystem: 'Reglas ligeras · d20' },
    { title: 'El faro de Bruma', desc: 'Partida corta de misterio, ideal para una primera sesión.', cover: '', icon: '☾', tag: 'INICIACIÓN', players: '1/4 plazas', host: 'Dani Sol', system: 'Sin experiencia previa', campaign: 'El faro de Bruma', campaignDescription: 'Una luz imposible guía a los barcos hacia un faro que lleva veinte años abandonado.', campaignSystem: 'Reglas ligeras · d20' }
  ];
  return appShell('discover', 'Descubrir partidas', `
    <div class="page-heading"><div><p class="eyebrow-ui">ENCUENTRA TU GRUPO</p><h1>Descubrir partidas</h1><p>Mesas abiertas para sumarte, probar una historia o conocer nuevos jugadores.</p></div><button class="ui-btn secondary" type="button" data-go="joinCampaign">＋ Tengo un código</button></div>
    <div class="discovery-tools"><label class="search-control"><input id="campaignSearch" type="search" placeholder="Busca por título, tema o narrador…" aria-label="Buscar partidas"></label><select id="campaignFilter" aria-label="Filtrar por género"><option value="all">Todos los géneros</option><option value="fantasia">Fantasía</option><option value="misterio">Misterio</option><option value="aventura">Aventura</option></select><select aria-label="Filtrar por experiencia"><option>Experiencia: cualquiera</option><option>Para principiantes</option></select></div>
    <p class="result-caption" id="searchCount">4 mesas abiertas · nuevas partidas cada semana</p>
    <div class="discovery-grid" id="discoveryGrid">${cards.map((card) => `<article class="card discovery-card" data-search-card data-genre="${card.tag.toLowerCase()}" data-search-text="${escapeHtml(`${card.title} ${card.desc} ${card.host} ${card.tag}`.toLowerCase())}">
      <div class="discovery-cover ${card.cover}"><span class="cover-icon" aria-hidden="true">${card.icon}</span><span class="cover-tag">${card.tag}</span></div><div class="discovery-card-body"><h2>${card.title}</h2><p>${card.desc}</p><div class="discovery-card-meta"><span>${card.players}</span><span>por ${card.host}</span></div><div class="discovery-card-footer"><span class="muted" style="font-size:7px">${card.system}</span><button class="ui-btn soft" type="button" data-campaign-title="${escapeHtml(card.campaign)}" data-campaign-description="${escapeHtml(card.campaignDescription)}" data-campaign-system="${escapeHtml(card.campaignSystem)}" data-go="campaignDetail">Ver partida →</button></div></div></article>`).join('')}</div>`);
}

function createCampaignScreen() {
  return appShell('dashboard', 'Nueva campaña', `
    <div class="page-heading"><div><p class="eyebrow-ui">PREPARA UNA MESA</p><h1>Crear campaña</h1><p>Define lo esencial. Podrás completar los detalles cuando invites al grupo.</p></div><span class="pill purple">Paso 1 de 1</span></div>
    <div class="form-layout"><form id="campaignForm" class="card form-card"><h2>La historia empieza con una idea</h2><p>Los campos marcados con * son necesarios para crear la mesa.</p><div class="form-grid">
      <div class="field span-two"><label for="campaignName">Nombre de la campaña *</label><input id="campaignName" name="title" type="text" value="Las cenizas de Valdoria" maxlength="60" required><span class="field-hint">Elige un nombre que el grupo pueda reconocer.</span></div>
      <div class="field"><label for="campaignGenre">Temática *</label><select id="campaignGenre" name="genre"><option>Fantasía y aventura</option><option>Misterio</option><option>Ciencia ficción</option><option>Contemporánea</option></select></div>
      <div class="field"><label for="campaignSystem">Sistema de reglas</label><select id="campaignSystem" name="system"><option>Sistema propio · d20</option><option>Reglas ligeras · d20</option><option>Sin sistema definido todavía</option></select></div>
      <div class="field span-two"><label for="campaignDescription">Resumen de la historia *</label><textarea id="campaignDescription" name="description" maxlength="240" required>Una estrella ha caído sobre el bosque de Valdoria. El pueblo necesita un grupo dispuesto a descubrir qué ha despertado bajo las ruinas.</textarea><span class="field-hint">Unas líneas ayudan a tus amigos a imaginar la aventura.</span></div>
      <div class="field"><label for="campaignSeats">Plazas para jugadores</label><select id="campaignSeats" name="seats"><option>4 jugadores</option><option>3 jugadores</option><option>5 jugadores</option><option>6 jugadores</option></select></div>
      <div class="field"><label for="campaignPrivacy">Visibilidad</label><select id="campaignPrivacy" name="privacy"><option>Privada · solo con invitación</option><option>Abierta · aparece en Descubrir</option></select></div>
    </div><div class="form-actions"><button class="ui-btn secondary" type="button" data-go="dashboard">Cancelar</button><button class="ui-btn primary" type="submit">Crear campaña <span aria-hidden="true">→</span></button></div></form>
    <aside class="card form-sidebar-card"><h3>Una mesa fácil de empezar</h3><div class="tip-row"><span class="tip-icon">✦</span><span><strong>Invita al grupo</strong><br>La campaña privada tendrá un código para compartir.</span></div><div class="tip-row"><span class="tip-icon">◷</span><span><strong>Acuerda el horario</strong><br>La fecha de sesión puede añadirse después.</span></div><div class="tip-row"><span class="tip-icon">♙</span><span><strong>Cada jugador crea su ficha</strong><br>Una ficha sencilla es suficiente para jugar.</span></div><div class="divider"></div><p class="field-hint">En esta maqueta la campaña se guarda solo durante la vista previa.</p></aside></div>`);
}

function campaignDetailScreen() {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  return appShell('dashboard', 'Detalle de campaña', `
    <div class="campaign-detail-hero"><div class="campaign-detail-copy"><p class="eyebrow">CAMPAÑA · PRIVADA</p><h1>${escapeHtml(state.campaignTitle)}</h1><p>${escapeHtml(state.campaignDescription)}</p></div><div class="campaign-detail-hero-actions"><button class="ui-btn" type="button" data-go="journal">▤ Diario</button><button class="ui-btn primary" type="button" data-go="lobby">Ir a sala de espera →</button></div></div>
    <div class="detail-metrics"><div class="metric-card"><small>ESTADO</small><strong><span class="pill green">En curso</span></strong></div><div class="metric-card"><small>SISTEMA</small><strong>${escapeHtml(state.campaignSystem)}</strong></div><div class="metric-card"><small>JUGADORES</small><strong>4 de 5 plazas</strong></div><div class="metric-card"><small>PRÓXIMA SESIÓN</small><strong>Jue. 3 dic · 19:30</strong></div></div>
    <div class="detail-columns"><article class="card card-pad"><div class="card-title-row"><h2>El grupo</h2><button class="text-link" type="button" data-toast="Código de invitación copiado: VALD-ORIA">Copiar invitación ↗</button></div>
      <div class="roster-row">${avatar(initials)}<span class="roster-copy"><strong>${escapeHtml(state.playerName)}</strong><small>${escapeHtml(state.characterName)} · ${escapeHtml(state.characterClass)}</small></span><span class="pill purple">Narradora</span></div>
      <div class="roster-row">${avatar('TN','mint')}<span class="roster-copy"><strong>Tomás Niebla</strong><small>Bran Rocafirme · Guardián</small></span><span class="roster-role">Jugador</span></div>
      <div class="roster-row">${avatar('MR','gold')}<span class="roster-copy"><strong>Mara Roble</strong><small>Sael Viento · Bardo</small></span><span class="roster-role">Jugador</span></div>
      <div class="roster-row">${avatar('LC','rose')}<span class="roster-copy"><strong>Leo Cid</strong><small>Oren Musgo · Sanador</small></span><span class="roster-role">Jugador</span></div>
    </article><div class="dash-side-stack"><article class="card card-pad"><div class="card-title-row"><h2>Próxima sesión</h2><span class="pill gold">En 2 días</span></div><div class="session-agenda"><i class="agenda-marker"></i><span><strong>La caída de la estrella</strong><small>Jueves, 3 de diciembre · 19:30<br>Duración estimada: 2 horas</small></span></div><div class="divider"></div><button class="ui-btn primary full" type="button" data-go="lobby">Preparar la mesa</button></article><article class="card card-pad"><div class="card-title-row"><h2>Herramientas</h2></div><div class="tag-row"><button class="ui-btn soft small" type="button" data-go="characterSheet">♙ Ver ficha</button><button class="ui-btn secondary small" type="button" data-go="journal">▤ Abrir diario</button></div></article></div></div>`);
}

function joinCampaignScreen() {
  return appShell('joinCampaign', 'Unirme a una campaña', `
    <section class="join-screen"><div class="join-card"><span class="join-symbol" aria-hidden="true">↗</span><p class="eyebrow-ui">INVITACIÓN DE TU GRUPO</p><h1>¿Tienes un código?</h1><p>Introduce el código que te ha enviado quien organiza la partida. Te mostraremos la campaña antes de entrar.</p>
      <form id="joinForm"><div class="field"><label for="inviteCode">Código de invitación</label><span class="invite-code"><input id="inviteCode" name="code" type="text" value="BRUMA-24" placeholder="Ej. VALD-ORIA" maxlength="16" autocomplete="off" required><button class="ui-btn primary" type="submit">Buscar mesa →</button></span></div><span class="field-hint">Los códigos no distinguen entre mayúsculas y minúsculas.</span></form>
      <div class="join-divider">o descubre mesas abiertas</div><button class="ui-btn secondary full" type="button" data-go="discover">Explorar partidas disponibles</button><div class="join-help" style="margin-top:14px"><strong>¿No tienes código?</strong> Pide a la persona narradora que abra el detalle de su campaña y comparta la invitación.</div>
    </div></section>`);
}

function lobbyScreen() {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  return appShell('dashboard', 'Sala de espera', `
    <div class="lobby-banner"><div><p class="eyebrow">SALA DE ESPERA · PARTIDA PRIVADA</p><h1>La caída de la estrella</h1><p>${escapeHtml(state.campaignTitle)} &nbsp;·&nbsp; Jueves, 3 de diciembre · 19:30</p></div><span class="pill green">● &nbsp;Sala abierta</span></div>
    <div class="lobby-content"><article class="card card-pad"><div class="card-title-row"><h2>El grupo está casi listo</h2><span class="pill purple">4 / 5 jugadores</span></div>
      <div class="lobby-player">${avatar(initials)}<span class="lobby-player-copy"><strong>${escapeHtml(state.playerName)} <span class="pill purple">Tú · Narradora</span></strong><small>${escapeHtml(state.characterName)} · ${escapeHtml(state.characterClass)}</small></span><span class="ready-status" style="color:#9c762f">● Preparando</span></div>
      <div class="lobby-player">${avatar('TN','mint')}<span class="lobby-player-copy"><strong>Tomás Niebla</strong><small>Bran Rocafirme · Guardián</small></span><span class="ready-status">● Listo</span></div>
      <div class="lobby-player">${avatar('MR','gold')}<span class="lobby-player-copy"><strong>Mara Roble</strong><small>Sael Viento · Bardo</small></span><span class="ready-status">● Listo</span></div>
      <div class="lobby-player">${avatar('LC','rose')}<span class="lobby-player-copy"><strong>Leo Cid</strong><small>Oren Musgo · Sanador</small></span><span class="ready-status">● Listo</span></div>
      <div class="divider"></div><div class="tag-row"><button class="ui-btn secondary" type="button" data-toast="Invitación copiada: BRUMA-24">Copiar código de invitación</button><button class="ui-btn soft" type="button" data-action="toggle-ready">✓ <span>Marcarme listo</span></button></div>
    </article><div class="dash-side-stack"><article class="character-mini"><div class="card-title-row"><h3>Tu personaje</h3><button class="text-link" type="button" data-go="characterEditor">Editar</button></div><div class="character-mini-top"><span class="character-portrait" aria-hidden="true">♙</span><span><strong>${escapeHtml(state.characterName)}</strong><small>${escapeHtml(state.characterSpecies)} · ${escapeHtml(state.characterClass)}</small></span></div><div class="lobby-checklist"><span><i class="checkmark">✓</i> Ficha lista para jugar</span><span><i class="checkmark">✓</i> Tiradas de d20 disponibles</span></div><button class="ui-btn secondary full" type="button" data-go="characterSheet">Abrir ficha de personaje</button></article>
      <article class="card card-pad"><div class="card-title-row"><h2>Antes de empezar</h2><span class="pill gold">Consejo</span></div><p class="muted" style="font-size:8px;line-height:1.55;margin:0">Ten a mano algo para beber, comprueba el audio y prepara una idea para tu primera escena.</p><div class="divider"></div><button class="ui-btn primary full" type="button" data-go="gameRoom">Entrar en la mesa →</button></article></div></div>`);
}

const battleMapColumns = 21;
const battleMapRows = 14;
const mapPresets = [
  { id: 'ruinas', name: 'Ruinas del Alba', src: 'assets/ruinas-grid.png', stamp: 'ROBLEDAL GRIS · RUINAS', alt: 'Mapa de referencia cenital de las ruinas de piedra del Robledal Gris, con casillas cuadradas.' },
  { id: 'bosque', name: 'Claro del Robledal', src: 'assets/maps/bosque-robledal.jpg', stamp: 'BOSQUE ANTIGUO · CLARO', alt: 'Mapa cenital de un claro en un bosque antiguo con un santuario en ruinas.' },
  { id: 'cripta', name: 'Cripta de Valdoria', src: 'assets/maps/cripta-antigua.jpg', stamp: 'SUBSUELO · CRIPTA', alt: 'Mapa cenital de una cripta de piedra con sarcófagos, pasillos y un altar.' },
  { id: 'taberna', name: 'Taberna del Ciervo', src: 'assets/maps/taberna-ciervo.jpg', stamp: 'VALDORIA · TABERNA', alt: 'Mapa cenital del interior de una taberna fantástica con barra, mesas y chimenea.' }
];

function activeMapPreset() {
  return mapPresets.find((preset) => preset.id === state.activeMapId) || mapPresets[0];
}

function mapCoordinate(col, row) {
  return `${String.fromCharCode(65 + col)}${row + 1}`;
}

function renderBattleMapCells() {
  const { row: playerRow, col: playerCol } = state.mapPosition;
  const initials = state.characterName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  let markup = '';
  for (let row = 0; row < battleMapRows; row += 1) {
    for (let col = 0; col < battleMapColumns; col += 1) {
      const isPlayer = row === playerRow && col === playerCol;
      const isAdjacent = Math.abs(row - playerRow) + Math.abs(col - playerCol) === 1;
      const canMove = isAdjacent && state.movementPoints > 0;
      const coordinate = mapCoordinate(col, row);
      const classes = ['map-cell'];
      if (isPlayer) classes.push('current-cell');
      if (canMove) classes.push('move-target');
      const token = isPlayer ? `<span class="map-token hero-token" aria-hidden="true">${escapeHtml(initials)}</span>` : '';
      const label = isPlayer ? `${coordinate}, ${state.characterName}, posición actual` : canMove ? `${coordinate}, mover aquí por un punto de movimiento` : `${coordinate}, casilla de la cuadrícula`;
      markup += `<button class="${classes.join(' ')}" type="button" data-map-cell data-row="${row}" data-col="${col}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"${!isPlayer && !canMove ? ' disabled' : ''}>${token}</button>`;
    }
  }
  return markup;
}

function gameRoomScreen() {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  const map = activeMapPreset();
  const messages = [
    { who: `${state.playerName} (narradora)`, initials: 'IL', tone: '', time: '19:42', text: 'La puerta de piedra cede. Desde el interior llega un murmullo.' },
    { who: 'Tomás', initials: 'TN', tone: 'mint', time: '19:43', text: 'Levanto el escudo y avanzo despacio.' },
    { who: 'Mara', initials: 'MR', tone: 'gold', time: '19:44', text: '¿Puedo revisar las runas antes de entrar?' }
  ];
  const allMessages = [...messages, ...state.chat];
  return `<section class="game-room"><header class="game-topbar"><div class="game-title-wrap"><button class="game-back" type="button" data-go="campaignDetail" aria-label="Volver al detalle de campaña">←</button><span><strong>${escapeHtml(state.campaignTitle)} · La caída de la estrella</strong><small>Sesión 03 · jueves, 3 dic · 19:42</small></span></div><div class="game-tools"><span class="live-pill">● EN MESA</span><button type="button" title="Notas de campaña" data-go="journal">▤</button><button type="button" title="Perfil" data-go="profile">♙</button></div></header>
    <div class="game-body"><div class="scene-column"><article class="scene-board battle-map-card">
        <div class="battle-map-heading"><div><span class="scene-label">ESCENA ACTUAL · VISTA CENITAL</span><h1 class="battle-map-title" id="sceneMapTitle">${escapeHtml(map.name)}</h1></div><div class="battle-map-actions"><label class="map-select-label" for="battleMapSelect">MAPA</label><select class="battle-map-select" id="battleMapSelect" aria-label="Seleccionar mapa predefinido">${mapPresets.map((preset) => `<option value="${preset.id}" ${preset.id === map.id ? 'selected' : ''}>${escapeHtml(preset.name)}</option>`).join('')}</select><span class="map-coord-chip">CASILLA <strong id="currentMapCoordinate">${mapCoordinate(state.mapPosition.col, state.mapPosition.row)}</strong></span></div></div>
        <div class="battle-map-viewport"><img class="battle-map-image" id="battleMapImage" src="${map.src}" alt="${escapeHtml(map.alt)}"><div class="battle-map-grid" id="battleMapGrid" role="group" aria-label="Mapa de la escena visto desde arriba. Cuadrícula de 21 por 14 casillas; mueve una casilla arriba, abajo, izquierda o derecha">${renderBattleMapCells()}</div><span class="battle-map-stamp" id="battleMapStamp" aria-hidden="true">${escapeHtml(map.stamp)}</span></div>
        <div class="movement-toolbar"><div class="movement-summary"><span class="movement-icon" aria-hidden="true">✥</span><span><strong>Movimiento</strong><small id="movementCount">${state.movementPoints}/${state.maxMovementPoints} PM · demo</small></span></div><p class="movement-rule">Elige una casilla contigua: <strong>arriba, abajo, izquierda o derecha</strong>. Cuesta 1 punto por casilla; no hay diagonales.</p><button class="ui-btn secondary small" type="button" data-action="reset-movement">Restablecer turno</button></div>
        <span id="movementAnnouncement" class="sr-only" role="status" aria-live="polite"></span>
      </article>
      <article class="chat-card"><div class="chat-heading"><strong>Conversación de la mesa</strong><small>4 participantes · solo texto</small></div><div class="chat-messages" id="chatMessages">${allMessages.map((message) => `<div class="chat-message">${avatar(message.initials, message.tone)}<div class="chat-message-copy"><strong>${escapeHtml(message.who)}</strong><small>${escapeHtml(message.time)}</small><p>${escapeHtml(message.text)}</p></div></div>`).join('')}</div><form id="chatForm" class="chat-compose"><input id="chatInput" type="text" maxlength="180" placeholder="Escribe una acción o una pregunta…" aria-label="Mensaje de la partida" required><button type="submit" aria-label="Enviar mensaje">➤</button></form></article></div>
      <aside class="game-sidebar"><h2>En la mesa</h2><div class="game-player">${avatar(initials)}<span class="game-player-copy"><strong>${escapeHtml(firstName())} (tú)</strong><small>${escapeHtml(state.characterName)} · ${escapeHtml(state.characterClass)}</small></span><i class="game-player-state"></i></div><div class="game-player">${avatar('TN','mint')}<span class="game-player-copy"><strong>Tomás Niebla</strong><small>Bran · Guardián</small></span><i class="game-player-state"></i></div><div class="game-player">${avatar('MR','gold')}<span class="game-player-copy"><strong>Mara Roble</strong><small>Sael · Bardo</small></span><i class="game-player-state"></i></div><div class="game-player">${avatar('LC','rose')}<span class="game-player-copy"><strong>Leo Cid</strong><small>Oren · Sanador</small></span><i class="game-player-state"></i></div>
        <div class="dice-widget"><span class="dice-label">Tirada rápida · d20</span><div class="dice-number" id="diceNumber">${state.lastRoll ?? '20'}</div><p id="diceResult">${state.lastRoll ? `${escapeHtml(firstName())} obtiene un ${state.lastRoll}.` : 'Pulsa para tirar un dado de veinte caras.'}</p><button class="ui-btn" type="button" data-action="roll-d20">Lanzar d20</button></div>
        <div class="game-shortcuts"><button type="button" data-go="characterSheet"><span>♙ &nbsp;Mi ficha</span><span>→</span></button><button type="button" data-go="journal"><span>▤ &nbsp;Diario de campaña</span><span>→</span></button><button type="button" data-go="campaignDetail"><span>☷ &nbsp;Detalles de mesa</span><span>→</span></button></div>
      </aside></div></section>`;
}

function characterSheetScreen() {
  return appShell('journal', 'Ficha de personaje', `
    <div class="page-heading"><div><p class="eyebrow-ui">FICHA DE AVENTURERA</p><h1>Personaje</h1><p>Estadísticas esenciales para jugar sin apartar la vista de la historia.</p></div><button class="ui-btn primary" type="button" data-go="characterEditor">Editar ficha ✎</button></div>
    <section class="sheet-hero"><div class="sheet-identity"><span class="sheet-portrait" aria-hidden="true">♙</span><span><h1>${escapeHtml(state.characterName)}</h1><p>${escapeHtml(state.characterSpecies)} · ${escapeHtml(state.characterClass)} · Alineamiento: Neutral buena</p></span></div><span class="sheet-level"><strong>Nivel 3</strong><small>Exploradora</small></span></section>
    <div class="sheet-stats-bar"><div class="sheet-stat"><small>Puntos de vida</small><strong>24 / 28</strong></div><div class="sheet-stat"><small>Defensa</small><strong>15</strong></div><div class="sheet-stat"><small>Iniciativa</small><strong>+3</strong></div><div class="sheet-stat"><small>Experiencia</small><strong>1.250 PX</strong></div></div>
    <div class="sheet-columns"><div class="dash-side-stack"><article class="card card-pad"><div class="card-title-row"><h2>Atributos</h2><span class="pill purple">Bonificador de competencia +2</span></div><div class="ability-grid"><div class="ability-box"><small>Fuerza</small><strong>12</strong><span>+1</span></div><div class="ability-box"><small>Destreza</small><strong>16</strong><span>+3</span></div><div class="ability-box"><small>Constitución</small><strong>13</strong><span>+1</span></div><div class="ability-box"><small>Inteligencia</small><strong>11</strong><span>+0</span></div><div class="ability-box"><small>Sabiduría</small><strong>15</strong><span>+2</span></div><div class="ability-box"><small>Carisma</small><strong>10</strong><span>+0</span></div></div><div class="divider"></div><div class="card-title-row"><h3>Habilidades</h3><button class="text-link" type="button" data-go="gameRoom">Volver a la mesa →</button></div><div class="skill-list"><div class="skill-item"><span>Acrobacias</span><strong>+5</strong></div><div class="skill-item"><span>Percepción</span><strong>+4</strong></div><div class="skill-item"><span>Sigilo</span><strong>+5</strong></div><div class="skill-item"><span>Supervivencia</span><strong>+4</strong></div><div class="skill-item"><span>Investigación</span><strong>+2</strong></div><div class="skill-item"><span>Trato con animales</span><strong>+4</strong></div></div></article></div>
      <div class="dash-side-stack"><article class="card card-pad"><div class="card-title-row"><h2>Equipo</h2><span class="pill gray">4 objetos</span></div><div class="inventory-row"><span>Arco corto</span><span>1d6 · 24 flechas</span></div><div class="inventory-row"><span>Daga de viaje</span><span>1d4</span></div><div class="inventory-row"><span>Capa de hojas</span><span>Utilidad</span></div><div class="inventory-row"><span>Kit de exploración</span><span>Ligero</span></div></article><article class="card card-pad"><div class="card-title-row"><h2>Trasfondo</h2><span class="pill gold">Exploradora</span></div><p class="muted" style="font-size:8px;line-height:1.6;margin:0">Iria conoce los senderos del Robledal Gris. Busca a su hermano, desaparecido después de que una estrella azul iluminara el valle.</p></article></div></div>`);
}

function characterEditorScreen() {
  return appShell('journal', 'Editar personaje', `
    <div class="page-heading"><div><p class="eyebrow-ui">PERSONAJE · CAMBIOS LOCALES</p><h1>Editar ficha</h1><p>Actualiza los datos básicos de tu héroe antes de volver a la mesa.</p></div><button class="ui-btn secondary" type="button" data-go="characterSheet">← Volver a ficha</button></div>
    <div class="editor-layout"><form id="characterForm" class="card editor-card"><h2>Identidad del personaje</h2><p>Los atributos de combate son de ejemplo para este primer diseño.</p><div class="form-grid"><div class="field span-two"><label for="heroName">Nombre *</label><input id="heroName" name="name" type="text" value="${escapeHtml(state.characterName)}" maxlength="40" required></div><div class="field"><label for="heroSpecies">Linaje</label><select id="heroSpecies" name="species"><option ${state.characterSpecies === 'Elfa del bosque' ? 'selected' : ''}>Elfa del bosque</option><option>Humana</option><option>Enano de las colinas</option><option>Mediano viajero</option></select></div><div class="field"><label for="heroClass">Clase</label><select id="heroClass" name="class"><option ${state.characterClass === 'Exploradora' ? 'selected' : ''}>Exploradora</option><option>Guerrero</option><option>Bardo</option><option>Sanador</option><option>Hechicera</option></select></div><div class="field"><label for="heroLevel">Nivel</label><select id="heroLevel" name="level"><option>Nivel 1</option><option>Nivel 2</option><option selected>Nivel 3</option><option>Nivel 4</option></select></div><div class="field"><label for="heroBackground">Trasfondo</label><select id="heroBackground" name="background"><option>Exploradora</option><option>Artesana</option><option>Erudita</option><option>Viajera</option></select></div><div class="field span-two"><label for="heroStory">Historia breve</label><textarea id="heroStory" name="story">Conoce los senderos del Robledal Gris y busca a su hermano, desaparecido tras la caída de una estrella azul.</textarea></div></div><div class="form-actions"><button class="ui-btn secondary" type="button" data-go="characterSheet">Cancelar</button><button class="ui-btn primary" type="submit">Guardar ficha</button></div></form>
      <aside class="editor-side"><h3>Ficha de ${escapeHtml(state.characterName)}</h3><p>Tu grupo podrá consultar la información básica de tu personaje durante la sesión.</p><div class="editor-preview"><strong>Lo que verá tu grupo</strong><small>${escapeHtml(state.characterSpecies)} · ${escapeHtml(state.characterClass)} · Nivel 3</small><small>24 puntos de vida · Defensa 15</small></div><div class="editor-warning">Consejo: con nombre, clase y una motivación clara ya tienes lo necesario para empezar.</div><button class="ui-btn" type="button" style="margin-top:11px;color:#f2e0b9;background:rgba(213,166,85,.16)" data-go="characterSheet">Ver ficha completa →</button></aside></div>`);
}

function journalScreen() {
  const staticEntries = [
    { day: '28', month: 'NOV', title: 'La posada del Ciervo Azul', author: 'Iria Lumbre · sesión 02', text: 'Tomás encontró el símbolo de la estrella grabado bajo la mesa. Mara habló con la dueña: el mensajero llegó desde el norte y no volvió a salir del bosque.' },
    { day: '21', month: 'NOV', title: 'Un brillo entre los árboles', author: 'Nara · sesión 01', text: 'La luz azul apareció sobre el Robledal Gris. El grupo aceptó acompañar a la cartógrafa hasta las ruinas del Alba.' }
  ];
  const entries = [...state.notes.map((note) => ({ day: '01', month: 'DIC', title: note.title, author: `${state.playerName} · nota nueva`, text: note.text })), ...staticEntries];
  return appShell('journal', 'Diario compartido', `
    <div class="page-heading"><div><p class="eyebrow-ui">${escapeHtml(state.campaignTitle)}</p><h1>Diario de campaña</h1><p>Un recuerdo compartido de pistas, decisiones y próximos pasos.</p></div><span class="pill purple">Visible para el grupo</span></div>
    <div class="journal-layout"><article class="card card-pad"><div class="card-title-row"><h2>Crónica de la aventura</h2><span class="pill gray">${entries.length} entradas</span></div>${entries.map((entry) => `<div class="journal-entry"><span class="journal-date"><small>${entry.month}</small><strong>${entry.day}</strong></span><div class="journal-entry-copy"><strong>${escapeHtml(entry.title)}</strong><small>${escapeHtml(entry.author)}</small><p>${escapeHtml(entry.text)}</p></div></div>`).join('')}</article>
      <div class="dash-side-stack"><article class="card card-pad"><div class="card-title-row"><h2>Objetivos del grupo</h2><span class="pill gold">Capítulo I</span></div><div class="quest-item done"><i class="quest-mark"></i><span><strong>Seguir la pista del mensajero</strong><small>La última huella apunta al norte.</small></span></div><div class="quest-item"><i class="quest-mark"></i><span><strong>Encontrar las ruinas del Alba</strong><small>Preguntar a la cartógrafa por el sendero.</small></span></div><div class="quest-item"><i class="quest-mark"></i><span><strong>Averiguar qué cayó del cielo</strong><small>La luz azul no aparece en ningún mapa.</small></span></div></article>
      <form id="noteForm" class="card add-note-card"><h3>Añadir un recuerdo</h3><div class="field"><label for="noteText">Nota para el grupo</label><textarea id="noteText" name="noteText" maxlength="180" placeholder="Una pista, una idea o algo que no queréis olvidar…" required></textarea></div><div class="form-actions"><button class="ui-btn primary" type="submit">Guardar nota</button></div></form><button class="ui-btn secondary" type="button" data-go="gameRoom">← Volver a la mesa</button></div></div>`);
}

function profileScreen() {
  const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
  return appShell('profile', 'Perfil de usuario', `
    <div class="page-heading"><div><p class="eyebrow-ui">TU ESPACIO DE JUEGO</p><h1>Perfil</h1><p>Tu identidad para las mesas y campañas de RolLinea.</p></div><button class="ui-btn secondary" type="button" data-go="settings">⚙ Ajustes</button></div>
    <section class="profile-banner"><span class="profile-large-avatar">${escapeHtml(initials)}</span><span class="profile-banner-copy"><h1>${escapeHtml(state.playerName)}</h1><p>Jugador desde noviembre de 2026 · Asturias, España</p></span><button class="ui-btn" type="button" data-go="settings">Editar perfil</button></section>
    <div class="profile-layout"><article class="card card-pad"><div class="card-title-row"><h2>Información personal</h2><span class="pill green">Perfil visible al grupo</span></div><div class="info-list"><div class="info-item"><small>Nombre para mostrar</small><strong>${escapeHtml(state.playerName)}</strong></div><div class="info-item"><small>Correo electrónico</small><strong>${escapeHtml(state.playerEmail)}</strong></div><div class="info-item"><small>Zona horaria</small><strong>Europa / Madrid</strong></div><div class="info-item"><small>Estilo de juego</small><strong>Narración y aventura</strong></div><div class="info-item"><small>Experiencia</small><strong>Jugadora ocasional</strong></div><div class="info-item"><small>Disponibilidad</small><strong>Jueves por la tarde</strong></div></div><div class="divider"></div><div class="card-title-row"><h3>Sobre mí</h3><button class="text-link" type="button" data-go="settings">Editar</button></div><p class="muted" style="font-size:8px;line-height:1.55;margin:0">Me gustan las historias de fantasía, explorar ruinas antiguas y jugar en grupo sin prisas.</p></article>
      <div class="dash-side-stack"><article class="card card-pad"><div class="card-title-row"><h2>Mi actividad</h2></div><div class="profile-stat-row"><span>Campañas</span><strong>2</strong></div><div class="profile-stat-row"><span>Sesiones jugadas</span><strong>8</strong></div><div class="profile-stat-row"><span>Personajes creados</span><strong>3</strong></div></article><article class="card card-pad"><div class="card-title-row"><h2>Campaña activa</h2><span class="pill green">En curso</span></div><strong style="font-size:9px;color:#454351">${escapeHtml(state.campaignTitle)}</strong><p class="muted" style="font-size:8px;margin:4px 0 10px">Narradora · próxima sesión el 3 dic</p><button class="ui-btn soft small" type="button" data-go="campaignDetail">Ver campaña →</button></article></div></div>`);
}

function settingsScreen() {
  return appShell('profile', 'Ajustes', `
    <div class="page-heading"><div><p class="eyebrow-ui">PREFERENCIAS</p><h1>Ajustes</h1><p>Configura cómo quieres participar en tus mesas.</p></div><button class="ui-btn secondary" type="button" data-go="profile">← Volver al perfil</button></div>
    <div class="settings-layout"><div><section class="card settings-section"><h2>Notificaciones</h2><p>Elige qué avisos quieres recibir sobre tus campañas.</p>
      <div class="setting-row"><span class="setting-copy"><strong>Recordatorio de sesión</strong><small>Un aviso una hora antes de empezar.</small></span><button class="toggle" type="button" role="switch" aria-checked="true" aria-label="Recordatorio de sesión"><span></span></button></div>
      <div class="setting-row"><span class="setting-copy"><strong>Mensajes de campaña</strong><small>Cuando alguien añade una nota o te menciona.</small></span><button class="toggle" type="button" role="switch" aria-checked="true" aria-label="Mensajes de campaña"><span></span></button></div>
      <div class="setting-row"><span class="setting-copy"><strong>Novedades de la comunidad</strong><small>Partidas abiertas y nuevas funciones.</small></span><button class="toggle" type="button" role="switch" aria-checked="false" aria-label="Novedades de la comunidad"><span></span></button></div>
    </section><section class="card settings-section"><h2>Privacidad y accesibilidad</h2><p>Preferencias básicas de cuenta para la primera versión.</p><div class="field"><label for="language">Idioma de la interfaz</label><select id="language"><option>Español</option><option>English</option></select></div><div class="setting-row" style="margin-top:10px"><span class="setting-copy"><strong>Mostrar mi perfil a jugadores</strong><small>Solo las personas de tus mesas verán estos datos.</small></span><button class="toggle" type="button" role="switch" aria-checked="true" aria-label="Mostrar mi perfil"><span></span></button></div></section>
      <div class="form-actions"><button class="ui-btn secondary" type="button" data-go="profile">Cancelar</button><button class="ui-btn primary" type="button" data-action="save-settings">Guardar preferencias</button></div></div>
      <aside class="settings-side"><h3>Tu cuenta</h3><p>Estás usando una cuenta de demostración. No hay datos guardados ni mensajes enviados desde este prototipo.</p><button class="ui-btn" type="button" data-go="login">Cerrar sesión</button></aside></div>`);
}

const screens = [
  { id: 'welcome', title: 'Bienvenida', group: 'Acceso', route: '/bienvenida', note: 'Presenta la propuesta y permite iniciar sesión o crear una cuenta. Es el punto de entrada al flujo principal.', render: welcomeScreen },
  { id: 'login', title: 'Iniciar sesión', group: 'Acceso', route: '/iniciar-sesion', note: 'Recoge correo y contraseña para volver a las mesas del usuario; enlaza con registro o continúa a Mis campañas.', render: loginScreen },
  { id: 'register', title: 'Crear cuenta', group: 'Acceso', route: '/registro', note: 'Da de alta el perfil básico del jugador y continúa al inicio de sus campañas.', render: registerScreen },
  { id: 'dashboard', title: 'Mis campañas', group: 'Campañas', route: '/mis-campanas', note: 'Resume las partidas activas, la próxima sesión y accesos para crear, descubrir o unirse a una mesa.', render: dashboardScreen },
  { id: 'discover', title: 'Descubrir partidas', group: 'Campañas', route: '/descubrir', note: 'Permite buscar partidas abiertas por título o temática y consultar su detalle antes de apuntarse.', render: discoverScreen },
  { id: 'createCampaign', title: 'Crear campaña', group: 'Campañas', route: '/campanas/nueva', note: 'Formulario para definir nombre, reglas, resumen y privacidad; al guardar abre el detalle de la campaña.', render: createCampaignScreen },
  { id: 'campaignDetail', title: 'Detalle de campaña', group: 'Campañas', route: '/campanas/detalle', note: 'Muestra historia, sistema, integrantes y próxima sesión; desde aquí se prepara la sala de espera.', render: campaignDetailScreen },
  { id: 'joinCampaign', title: 'Unirme con código', group: 'Campañas', route: '/campanas/unirse', note: 'Valida una invitación compartida por la persona narradora y lleva a la sala de espera de esa mesa.', render: joinCampaignScreen },
  { id: 'lobby', title: 'Sala de espera', group: 'Partida', route: '/sesion/sala-de-espera', note: 'Reúne a los participantes antes de jugar, confirma personajes y ofrece el acceso a la mesa online.', render: lobbyScreen },
  { id: 'gameRoom', title: 'Mesa de juego', group: 'Partida', route: '/sesion/mesa', note: 'La escena muestra el mapa cenital y permite elegir entre cuatro escenarios; cada paso ortogonal cuesta 1 punto. Desde aquí se abre la ficha o el diario.', render: gameRoomScreen },
  { id: 'characterSheet', title: 'Ficha de personaje', group: 'Partida', route: '/personajes/ficha', note: 'Consulta atributos, vida, habilidades y equipo; lleva a Editar ficha para cambiar datos o vuelve a la mesa.', render: characterSheetScreen },
  { id: 'characterEditor', title: 'Editar personaje', group: 'Partida', route: '/personajes/editar', note: 'Crea o actualiza la identidad y el trasfondo del personaje; guarda los cambios y vuelve a la ficha.', render: characterEditorScreen },
  { id: 'journal', title: 'Diario de campaña', group: 'Partida', route: '/campanas/diario', note: 'Conserva crónica y objetivos, permite añadir una nota y enlaza de vuelta a la mesa o al detalle de campaña.', render: journalScreen },
  { id: 'profile', title: 'Perfil', group: 'Cuenta', route: '/perfil', note: 'Presenta la identidad, preferencias de juego y actividad del jugador; enlaza con ajustes y campaña activa.', render: profileScreen },
  { id: 'settings', title: 'Ajustes', group: 'Cuenta', route: '/ajustes', note: 'Permite cambiar idioma, privacidad y preferencias de notificación antes de volver al perfil.', render: settingsScreen }
];

const screenById = Object.fromEntries(screens.map((screen, index) => [screen.id, { ...screen, number: String(index + 1).padStart(2, '0') }]));
const navGroups = ['Acceso', 'Campañas', 'Partida', 'Cuenta'];
const screenNav = document.getElementById('screenNav');
const screenRoot = document.getElementById('screenRoot');
const mapPanel = document.getElementById('mapPanel');
const prototypePanel = document.getElementById('prototypePanel');
const mapToggle = document.getElementById('mapToggle');
let currentScreen = 'welcome';
let toastTimer;

screenNav.innerHTML = navGroups.map((group) => {
  const items = screens.filter((screen) => screen.group === group);
  return `<section class="screen-group"><p class="group-label">${group}</p><div class="screen-list">${items.map((screen) => `<button class="screen-nav-button" type="button" data-go="${screen.id}" aria-current="false"><span class="screen-num">${screenById[screen.id].number}</span><span class="screen-nav-title">${screen.title}</span></button>`).join('')}</div></section>`;
}).join('');

const mapLayout = {
  welcome: { x: 30, y: 44 },
  login: { x: 216, y: 44 },
  register: { x: 216, y: 146 },
  dashboard: { x: 402, y: 44 },
  joinCampaign: { x: 402, y: 146 },
  createCampaign: { x: 588, y: 44 },
  discover: { x: 588, y: 146 },
  campaignDetail: { x: 774, y: 44 },
  lobby: { x: 960, y: 44 },
  characterSheet: { x: 960, y: 146 },
  gameRoom: { x: 1146, y: 44 },
  characterEditor: { x: 1146, y: 146 },
  journal: { x: 1146, y: 248 },
  profile: { x: 774, y: 350 },
  settings: { x: 960, y: 350 }
};
const mapNodeWidth = 148;
const mapNodeHeight = 62;
const mapEdges = [
  { from: 'welcome', to: 'login', type: 'main' },
  { from: 'welcome', to: 'register', type: 'branch' },
  { from: 'login', to: 'register', type: 'branch' },
  { from: 'login', to: 'dashboard', type: 'main' },
  { from: 'register', to: 'dashboard', type: 'branch' },
  { from: 'dashboard', to: 'createCampaign', type: 'main' },
  { from: 'dashboard', to: 'discover', type: 'branch' },
  { from: 'dashboard', to: 'joinCampaign', type: 'branch' },
  { from: 'discover', to: 'campaignDetail', type: 'branch' },
  { from: 'createCampaign', to: 'campaignDetail', type: 'main' },
  { from: 'campaignDetail', to: 'lobby', type: 'main' },
  { from: 'campaignDetail', to: 'characterSheet', type: 'branch' },
  { from: 'joinCampaign', to: 'lobby', type: 'branch' },
  { from: 'lobby', to: 'gameRoom', type: 'main' },
  { from: 'gameRoom', to: 'characterSheet', type: 'branch' },
  { from: 'characterSheet', to: 'characterEditor', type: 'branch' },
  { from: 'characterEditor', to: 'characterSheet', type: 'branch', reverse: true },
  { from: 'gameRoom', to: 'journal', type: 'branch' },
  { from: 'journal', to: 'gameRoom', type: 'branch', reverse: true },
  { from: 'gameRoom', to: 'profile', type: 'global', custom: 'M 1294 75 C 1310 75 1310 432 1274 432 L 952 432 C 932 432 930 409 922 381' },
  { from: 'profile', to: 'settings', type: 'branch' },
  { from: 'settings', to: 'profile', type: 'branch', reverse: true }
];

function edgePath(edge) {
  if (edge.custom) return edge.custom;
  const a = mapLayout[edge.from];
  const b = mapLayout[edge.to];
  const ax = a.x + mapNodeWidth / 2;
  const ay = a.y + mapNodeHeight / 2;
  const bx = b.x + mapNodeWidth / 2;
  const by = b.y + mapNodeHeight / 2;
  if (Math.abs(ax - bx) < 4) {
    const sx = ax + (edge.reverse ? 7 : 0);
    const ex = bx + (edge.reverse ? -7 : 0);
    const startY = by > ay ? a.y + mapNodeHeight : a.y;
    const endY = by > ay ? b.y : b.y + mapNodeHeight;
    const bend = edge.reverse ? 16 : 0;
    return `M ${sx + bend} ${startY} C ${sx + bend} ${(startY + endY) / 2}, ${ex + bend} ${(startY + endY) / 2}, ${ex + bend} ${endY}`;
  }
  const goesRight = bx > ax;
  const startX = goesRight ? a.x + mapNodeWidth : a.x;
  const endX = goesRight ? b.x : b.x + mapNodeWidth;
  let startY = ay;
  let endY = by;
  if (edge.reverse && Math.abs(ay - by) < 4) {
    startY += 6;
    endY += 6;
  }
  const midX = (startX + endX) / 2;
  const offset = edge.reverse ? 12 : 0;
  return `M ${startX} ${startY + offset} C ${midX} ${startY + offset}, ${midX} ${endY + offset}, ${endX} ${endY + offset}`;
}

function renderMap() {
  const svg = document.getElementById('navigationMap');
  const laneLabels = [
    { x: 30, y: 25, text: 'ACCESO' },
    { x: 402, y: 25, text: 'PREPARAR UNA MESA' },
    { x: 402, y: 132, text: 'RUTAS DE ENTRADA' },
    { x: 960, y: 25, text: 'ANTES DE JUGAR' },
    { x: 1146, y: 25, text: 'SESIÓN EN CURSO' },
    { x: 774, y: 331, text: 'CUENTA · ACCESO GLOBAL DESDE EL AVATAR' }
  ];
  const laneMarkup = laneLabels.map((label) => `<text class="map-lane-label" x="${label.x}" y="${label.y}">${label.text}</text>`).join('');
  const laneRules = [126, 228, 330].map((y) => `<line x1="22" y1="${y}" x2="1298" y2="${y}" stroke="rgba(215,211,236,.055)" stroke-dasharray="2 7"/>`).join('');
  const markerMarkup = `<defs>
    <marker id="arrow-main" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ad93f1"/></marker>
    <marker id="arrow-branch" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#77d6bd"/></marker>
    <marker id="arrow-global" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#e0bd70"/></marker>
  </defs>`;
  const edges = mapEdges.map((edge) => `<path class="map-edge ${edge.type}" d="${edgePath(edge)}" marker-end="url(#arrow-${edge.type})"/>`).join('');
  const nodes = screens.map((screen, index) => {
    const pos = mapLayout[screen.id];
    const num = String(index + 1).padStart(2, '0');
    const meta = screen.id === 'profile' ? 'desde avatar en cualquier pantalla' : screen.group;
    return `<g class="map-node" data-map-go="${screen.id}" tabindex="0" role="button" aria-label="Abrir pantalla ${num}: ${escapeHtml(screen.title)}" transform="translate(${pos.x},${pos.y})">
      <rect width="${mapNodeWidth}" height="${mapNodeHeight}" rx="10"></rect>
      <text class="node-number" x="11" y="17">${num} · ${screen.group.toUpperCase()}</text>
      <text class="node-label" x="11" y="36">${escapeHtml(screen.title)}</text>
      <text class="node-group" x="11" y="51">${screen.id === 'profile' ? 'avatar global → perfil' : screen.id === 'characterEditor' ? 'crear / editar ficha' : screen.id === 'gameRoom' ? 'vista cenital · cuadrícula' : screen.id === 'discover' ? 'búsqueda y filtros' : screen.id === 'joinCampaign' ? 'código de invitación' : screen.id === 'campaignDetail' ? 'grupo · próxima sesión' : screen.id === 'lobby' ? 'participantes · acceso' : screen.id === 'journal' ? 'crónica · objetivos' : screen.id === 'characterSheet' ? 'atributos · equipo' : screen.id === 'createCampaign' ? 'formulario de campaña' : screen.id === 'dashboard' ? 'campañas · accesos' : screen.id === 'register' ? 'alta de usuario' : screen.id === 'login' ? 'correo · contraseña' : screen.id === 'settings' ? 'privacidad · avisos' : 'entrada al prototipo'}</text>
    </g>`;
  }).join('');
  svg.innerHTML = `${markerMarkup}${laneMarkup}${laneRules}${edges}${nodes}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateBattleMap() {
  const grid = document.getElementById('battleMapGrid');
  if (!grid) return;
  grid.innerHTML = renderBattleMapCells();
  const coordinate = mapCoordinate(state.mapPosition.col, state.mapPosition.row);
  const preset = activeMapPreset();
  const coordinateLabel = document.getElementById('currentMapCoordinate');
  const movementLabel = document.getElementById('movementCount');
  const image = document.getElementById('battleMapImage');
  const title = document.getElementById('sceneMapTitle');
  const stamp = document.getElementById('battleMapStamp');
  const selector = document.getElementById('battleMapSelect');
  if (coordinateLabel) coordinateLabel.textContent = coordinate;
  if (movementLabel) movementLabel.textContent = `${state.movementPoints}/${state.maxMovementPoints} PM · demo`;
  if (image) { image.src = preset.src; image.alt = preset.alt; }
  if (title) title.textContent = preset.name;
  if (stamp) stamp.textContent = preset.stamp;
  if (selector) selector.value = preset.id;
}

function moveOnBattleMap(row, col) {
  const distance = Math.abs(row - state.mapPosition.row) + Math.abs(col - state.mapPosition.col);
  if (distance !== 1) {
    showToast('Solo puedes moverte a una casilla contigua en horizontal o vertical.');
    return;
  }
  if (state.movementPoints <= 0) {
    showToast('No quedan puntos de movimiento este turno.');
    return;
  }
  state.mapPosition = { row, col };
  state.movementPoints -= 1;
  updateBattleMap();
  const coordinate = mapCoordinate(col, row);
  const announcement = document.getElementById('movementAnnouncement');
  if (announcement) announcement.textContent = `${state.characterName} se mueve a la casilla ${coordinate}. Quedan ${state.movementPoints} puntos de movimiento.`;
  showToast(`${state.characterName} se mueve a ${coordinate}: −1 punto de movimiento.`);
}

function updateCaption(screen) {
  document.getElementById('captionNumber').textContent = screenById[screen.id].number;
  document.getElementById('captionKicker').textContent = screen.group.toUpperCase();
  document.getElementById('captionTitle').textContent = screen.title;
  document.getElementById('captionNote').textContent = screen.note;
  document.getElementById('chromePath').textContent = screen.route;
  document.querySelectorAll('.screen-nav-button').forEach((button) => {
    const active = button.dataset.go === screen.id;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-current', active ? 'page' : 'false');
  });
  document.getElementById('prevScreen').disabled = screens.findIndex((item) => item.id === screen.id) === 0;
  document.getElementById('nextScreen').disabled = screens.findIndex((item) => item.id === screen.id) === screens.length - 1;
}

function showScreen(id, options = {}) {
  const screen = screenById[id] || screenById.welcome;
  currentScreen = screen.id;
  screenRoot.innerHTML = screen.render();
  updateCaption(screen);
  if (options.push !== false && window.location.hash !== `#${screen.id}`) {
    window.history.pushState({ screen: screen.id }, '', `#${screen.id}`);
  }
  prototypePanel.hidden = false;
  mapPanel.hidden = true;
  mapToggle.setAttribute('aria-pressed', 'false');
  mapToggle.innerHTML = 'Ver mapa <span aria-hidden="true">⌘</span>';
  document.title = `${screen.title} · RolLinea`;
  if (options.scroll !== false) document.querySelector('.showcase-main').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setMapOpen(open) {
  prototypePanel.hidden = open;
  mapPanel.hidden = !open;
  mapToggle.setAttribute('aria-pressed', String(open));
  mapToggle.innerHTML = open ? 'Ver pantallas <span aria-hidden="true">↩</span>' : 'Ver mapa <span aria-hidden="true">⌘</span>';
  document.title = open ? 'Mapa de navegación · RolLinea' : `${screenById[currentScreen].title} · RolLinea`;
  if (open) renderMap();
}

function normalizeTitle(value) {
  return value.trim().replace(/\s+/g, ' ');
}

function handleGo(element) {
  const campaignTitle = element.dataset.campaignTitle;
  if (campaignTitle) {
    state.campaignTitle = campaignTitle;
    if (element.dataset.campaignDescription) state.campaignDescription = element.dataset.campaignDescription;
    if (element.dataset.campaignSystem) state.campaignSystem = element.dataset.campaignSystem;
  }
  showScreen(element.dataset.go);
}

document.addEventListener('click', (event) => {
  const goElement = event.target.closest('[data-go]');
  if (goElement) {
    event.preventDefault();
    handleGo(goElement);
    return;
  }

  const mapNode = event.target.closest('[data-map-go]');
  if (mapNode) {
    showScreen(mapNode.dataset.mapGo);
    return;
  }

  const mapCell = event.target.closest('[data-map-cell]');
  if (mapCell) {
    const row = Number(mapCell.dataset.row);
    const col = Number(mapCell.dataset.col);
    if (row === state.mapPosition.row && col === state.mapPosition.col) {
      showToast('Ese es tu lugar actual en el mapa.');
    } else {
      moveOnBattleMap(row, col);
    }
    return;
  }

  const toastElement = event.target.closest('[data-toast]');
  if (toastElement) {
    event.preventDefault();
    showToast(toastElement.dataset.toast);
    return;
  }

  if (event.target.closest('#mapToggle')) {
    setMapOpen(mapPanel.hidden);
    return;
  }
  if (event.target.closest('#backToScreens')) {
    setMapOpen(false);
    return;
  }
  if (event.target.closest('#prevScreen')) {
    const index = screens.findIndex((screen) => screen.id === currentScreen);
    if (index > 0) showScreen(screens[index - 1].id);
    return;
  }
  if (event.target.closest('#nextScreen')) {
    const index = screens.findIndex((screen) => screen.id === currentScreen);
    if (index < screens.length - 1) showScreen(screens[index + 1].id);
    return;
  }

  const action = event.target.closest('[data-action]');
  if (action?.dataset.action === 'reset-movement') {
    state.movementPoints = state.maxMovementPoints;
    updateBattleMap();
    const announcement = document.getElementById('movementAnnouncement');
    if (announcement) announcement.textContent = `Turno reiniciado. ${state.movementPoints} puntos de movimiento disponibles.`;
    showToast(`Turno reiniciado: ${state.maxMovementPoints} puntos de movimiento disponibles.`);
    return;
  }
  if (action?.dataset.action === 'roll-d20') {
    const roll = Math.floor(Math.random() * 20) + 1;
    state.lastRoll = roll;
    const number = document.getElementById('diceNumber');
    const result = document.getElementById('diceResult');
    if (number) number.textContent = String(roll);
    if (result) result.textContent = `${firstName()} obtiene un ${roll}${roll === 20 ? ' · ¡éxito crítico!' : roll === 1 ? ' · ¡fallo crítico!' : '.'}`;
    showToast(`Tirada d20: ${roll}.`);
    return;
  }
  if (action?.dataset.action === 'toggle-ready') {
    const label = action.querySelector('span');
    const isReady = action.classList.toggle('is-ready');
    if (label) label.textContent = isReady ? 'Estoy listo' : 'Marcarme listo';
    action.classList.toggle('green', isReady);
    showToast(isReady ? 'El grupo sabe que estás listo.' : 'Has cambiado tu estado de preparación.');
    return;
  }
  if (action?.dataset.action === 'save-settings') {
    showToast('Preferencias guardadas en esta vista previa.');
    return;
  }

  const toggle = event.target.closest('.toggle');
  if (toggle) {
    const next = toggle.getAttribute('aria-checked') !== 'true';
    toggle.setAttribute('aria-checked', String(next));
    return;
  }
});

document.addEventListener('keydown', (event) => {
  const mapNode = event.target.closest?.('[data-map-go]');
  if (mapNode && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showScreen(mapNode.dataset.mapGo);
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (form.id === 'loginForm') {
    event.preventDefault();
    const email = new FormData(form).get('email');
    state.playerEmail = String(email || state.playerEmail);
    const localName = state.playerEmail.split('@')[0].replace(/[._-]+/g, ' ').trim();
    if (localName) state.playerName = localName.split(' ').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
    showScreen('dashboard');
    showToast('Sesión iniciada en modo demostración.');
    return;
  }
  if (form.id === 'registerForm') {
    event.preventDefault();
    const formData = new FormData(form);
    state.playerName = normalizeTitle(formData.get('name')) || 'Aventurero';
    state.playerEmail = String(formData.get('email') || state.playerEmail);
    showScreen('dashboard');
    showToast(`¡Bienvenido/a, ${firstName()}! Tu cuenta de prueba está lista.`);
    return;
  }
  if (form.id === 'campaignForm') {
    event.preventDefault();
    const formData = new FormData(form);
    state.campaignTitle = normalizeTitle(formData.get('title')) || 'Nueva aventura';
    state.campaignDescription = normalizeTitle(formData.get('description')) || 'Una historia por descubrir junto al grupo.';
    state.campaignSystem = String(formData.get('system') || 'Sistema propio · d20');
    showScreen('campaignDetail');
    showToast('Campaña creada en esta vista previa.');
    return;
  }
  if (form.id === 'joinForm') {
    event.preventDefault();
    const code = String(new FormData(form).get('code') || '').trim().toUpperCase();
    if (!code) {
      showToast('Escribe el código de invitación para continuar.');
      return;
    }
    if (code.includes('BRUMA')) {
      state.campaignTitle = 'El faro de Bruma';
      state.campaignDescription = 'Una luz imposible guía a los barcos hacia un faro que lleva veinte años abandonado.';
      state.campaignSystem = 'Reglas ligeras · d20';
    }
    showScreen('lobby');
    showToast(`Código ${code} aceptado en modo demostración.`);
    return;
  }
  if (form.id === 'characterForm') {
    event.preventDefault();
    const formData = new FormData(form);
    state.characterName = normalizeTitle(formData.get('name')) || state.characterName;
    state.characterSpecies = String(formData.get('species') || state.characterSpecies);
    state.characterClass = String(formData.get('class') || state.characterClass);
    showScreen('characterSheet');
    showToast('Ficha actualizada en esta vista previa.');
    return;
  }
  if (form.id === 'noteForm') {
    event.preventDefault();
    const noteText = normalizeTitle(new FormData(form).get('noteText'));
    if (!noteText) return;
    const shortTitle = noteText.length > 42 ? `${noteText.slice(0, 39)}…` : noteText;
    state.notes.unshift({ title: shortTitle, text: noteText });
    showScreen('journal');
    showToast('Nota añadida al diario del grupo.');
    return;
  }
  if (form.id === 'chatForm') {
    event.preventDefault();
    const message = normalizeTitle(new FormData(form).get('message') || document.getElementById('chatInput')?.value || '');
    if (!message) return;
    const initials = state.playerName.split(/\s+/).map((part) => part[0] || '').join('').slice(0, 2).toUpperCase();
    state.chat.push({ who: `${firstName()} (tú)`, initials, tone: '', time: 'ahora', text: message });
    showScreen('gameRoom', { push: false, scroll: false });
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
  }
});

// Búsqueda y filtros locales: no hacen consultas a un servidor.
function filterDiscovery() {
  const search = document.getElementById('campaignSearch');
  const filterControl = document.getElementById('campaignFilter');
  const query = search?.value.trim().toLocaleLowerCase('es') || '';
  const filter = filterControl?.value || 'all';
  let visible = 0;
  document.querySelectorAll('[data-search-card]').forEach((card) => {
    const genre = card.dataset.genre;
    const genreMatches = filter === 'all' || (filter === 'fantasia' && genre === 'fantasía') || (filter === 'misterio' && genre === 'misterio') || (filter === 'aventura' && genre === 'aventura');
    const matches = genreMatches && card.dataset.searchText.includes(query);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  const count = document.getElementById('searchCount');
  if (count) {
    const details = query ? ` para «${search.value.trim()}»` : filter !== 'all' ? ' · filtros aplicados' : ' · nuevas partidas cada semana';
    count.textContent = `${visible} ${visible === 1 ? 'mesa abierta' : 'mesas abiertas'}${details}`;
  }
}

document.addEventListener('input', (event) => {
  if (event.target.id === 'campaignSearch') filterDiscovery();
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'battleMapSelect') {
    const preset = mapPresets.find((item) => item.id === event.target.value);
    if (!preset) return;
    state.activeMapId = preset.id;
    state.mapPosition = { row: 7, col: 9 };
    state.movementPoints = state.maxMovementPoints;
    updateBattleMap();
    const announcement = document.getElementById('movementAnnouncement');
    if (announcement) announcement.textContent = `Mapa ${preset.name} cargado. Posición inicial J8.`;
    showToast(`${preset.name} cargado. La cuadrícula y las reglas de movimiento se mantienen.`);
    return;
  }
  if (event.target.id === 'campaignFilter') filterDiscovery();
});

window.addEventListener('popstate', () => {
  const id = window.location.hash.slice(1);
  showScreen(screenById[id] ? id : 'welcome', { push: false, scroll: false });
});

const initialHash = window.location.hash.slice(1);
showScreen(screenById[initialHash] ? initialHash : 'welcome', { push: false, scroll: false });
renderMap();
