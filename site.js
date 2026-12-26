{
const C = CONTENU, $ = id => document.getElementById(id), tous = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
for (const e of tous('[data-c]')) e.textContent = C[e.dataset.c] || '';

$('diapos').innerHTML = C.accueil.map((p, i) => `<img src="${esc(p)}" alt="" class="${i ? '' : 'on'}">`).join('');
const paires = l => l.map(a => `<div><dt>${esc(a.titre)}</dt><dd>${esc(a.texte)}</dd></div>`).join('');
$('titres').innerHTML = paires(C.titres);
$('besoins').innerHTML = paires(C.besoins);
$('liste-engagements').innerHTML = paires(C.engagements);
$('photo-cabinet').innerHTML = `<img src="${esc(C.photoPresentation)}" alt="">`;
$('dirigeant').innerHTML = `<h3>${esc(C.dirigeant.nom)}</h3><p>${esc(C.dirigeant.fonction)}</p><ul>${C.dirigeant.titres.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

// Un onglet et un panneau par domaine
$('onglets').innerHTML = C.domaines.map((d, i) => `<button type="button" role="tab" id="onglet-${i}" aria-controls="panneau-${i}">${esc(d.titre)}</button>`).join('');
$('panneaux').innerHTML = C.domaines.map((d, i) => `<article role="tabpanel" id="panneau-${i}" aria-labelledby="onglet-${i}">
  <div class="cadre"><img src="${esc(d.photo)}" alt=""></div>
  <div class="detail"><h3>${esc(d.titre)}${d.mention ? ` <small>${esc(d.mention)}</small>` : ''}</h3>
  <p>${esc(d.texte)}</p>
  <ul>${d.services.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></article>`).join('');
const onglets = [...tous('[role=tab]')], panneaux = [...tous('[role=tabpanel]')];
const ouvrir = (n, focus) => {
  onglets.forEach((o, i) => { o.setAttribute('aria-selected', i === n); o.tabIndex = i === n ? 0 : -1; });
  panneaux.forEach((q, i) => q.classList.toggle('ouvert', i === n));
  const o = onglets[n], barre = $('onglets');
  barre.scrollTo({ left: o.offsetLeft - (barre.clientWidth - o.offsetWidth) / 2, behavior: 'smooth' });
  if (focus) o.focus({ preventScroll: true });
};
onglets.forEach((o, i) => {
  o.onclick = () => ouvrir(i);
  o.onkeydown = e => { const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: onglets.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); ouvrir((n + onglets.length) % onglets.length, true); } };
});
ouvrir(0);

const ligne = ([l, html]) => html ? `<div><dt>${l}</dt><dd>${html}</dd></div>` : '';

// Réalisations : cartes, filtre par domaine et fiche détaillée
const R = C.realisations;
$('realisations').hidden = !R.length;
$('chantiers').innerHTML = R.map((r, i) => `<li><button type="button" class="carte" data-i="${i}"><span class="cadre"><img src="${esc(r.photos[0])}" alt="" loading="lazy"></span><span class="texte"><b>${esc(r.titre)}</b><span>${[r.domaine, r.lieu, r.annee].filter(Boolean).map(esc).join(', ')}</span><span class="voir">Voir la fiche</span></span></button></li>`).join('');
const cartes = [...tous('#chantiers li')], plus = $('plus');
let filtre = '', deplie = false;
const domaines = [...new Set(R.map(r => r.domaine).filter(Boolean))];
const visibles = () => R.map((r, i) => i).filter(i => !filtre || R[i].domaine === filtre);
const trier = () => {
  const l = visibles();
  cartes.forEach((e, i) => { const k = l.indexOf(i); e.hidden = k < 0 || (k > 2 && !deplie); });
  plus.hidden = l.length <= 3;
  plus.setAttribute('aria-expanded', deplie);
  plus.textContent = deplie ? 'Voir moins' : `Voir les ${l.length} réalisations`;
  tous('#filtres button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filtre));
};
$('filtres').innerHTML = domaines.length > 1 ? ['', ...domaines].map(d => `<button type="button" data-f="${esc(d)}">${d ? esc(d) : 'Tout'}</button>`).join('') : '';
$('filtres').onclick = e => { const b = e.target.closest('button'); if (b) { filtre = b.dataset.f; deplie = false; trier(); } };
plus.onclick = () => { deplie = !deplie; trier(); };
trier();

const fiche = $('fiche-projet');
let ici = 0;
const montrer = i => {
  const r = R[ici = i];
  $('fp-photos').innerHTML = r.photos.map((p, k) => `<img src="${esc(p)}" alt="Photo ${k + 1} sur ${r.photos.length}">`).join('');
  $('fp-photos').scrollLeft = 0;
  $('fp-domaine').textContent = r.domaine + (r.photos.length > 1 ? `, ${r.photos.length} photos à faire glisser` : '');
  $('fp-titre').textContent = r.titre;
  $('fp-texte').textContent = r.texte;
  $('fp-details').innerHTML = [['Lieu', r.lieu], ['Année', r.annee], ['Client', r.client], ['Notre rôle', r.role], ['Durée', r.duree], ['Taille', r.surface]].map(([l, v]) => ligne([l, esc(v || '')])).join('');
  $('fp-prec').hidden = $('fp-suiv').hidden = visibles().length < 2;
};
const voisin = d => { const l = visibles(); montrer(l[(l.indexOf(ici) + d + l.length) % l.length]); };
$('chantiers').onclick = e => { const b = e.target.closest('.carte'); if (b) { montrer(+b.dataset.i); fiche.showModal(); fiche.scrollTop = 0; } };
$('fp-prec').onclick = () => voisin(-1);
$('fp-suiv').onclick = () => voisin(1);
$('fp-fermer').onclick = () => fiche.close();
fiche.onclick = e => { if (e.target === fiche) fiche.close(); };

const T = C.contact, lien = (h, t) => t && `<a href="${esc(h)}">${esc(t)}</a>`;
const appel = t => lien('tel:' + t.replace(/[^+\d]/g, ''), t), courriel = m => lien('mailto:' + m, m);
$('coordonnees').innerHTML = [
  ['Téléphone', T.telephones.map(appel).join('<br>')],
  ['WhatsApp', lien('https://wa.me/' + T.whatsapp.replace(/\D/g, ''), T.whatsapp)],
  ['E-mail', T.emails.map(courriel).join('<br>')],
  ['Siège', esc(T.adresse)],
  ['Courrier', esc(T.postale)],
  ['Horaires', esc(T.horaires)]].map(ligne).join('');

// Demande guidée : compose un message pour WhatsApp ou l'e-mail, rien n'est enregistré
const numero = T.whatsapp.replace(/\D/g, ''), demande = $('demande');
$('sujets').insertAdjacentHTML('beforeend', C.demandes.map((a, i) => `<label><input type="radio" name="sujet" value="${i}"${i ? '' : ' checked'}><span>${esc(a.titre)}</span></label>`).join(''));
const sujet = () => C.demandes[demande.elements.sujet.value];
const aider = () => { $('d-aide').textContent = 'À préciser : ' + sujet().aide; };
$('sujets').onchange = aider;
aider();
$('envois').innerHTML = [numero && ['wa', 'Envoyer sur WhatsApp'], T.emails[0] && ['mail', 'Envoyer par e-mail']].filter(Boolean).map(([v, t]) => `<button class="bouton" value="${v}">${t}</button>`).join('');
demande.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(demande), champ = k => (d.get(k) || '').trim(), par = e.submitter?.value || $('envois').firstChild.value;
  const objet = sujet().titre, message = `Bonjour, je suis ${champ('nom')}${champ('lieu') ? ` (${champ('lieu')})` : ''}.\nObjet : ${objet}\n\n${champ('texte')}`;
  if (par === 'wa') return void window.open(`https://wa.me/${numero}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  location.href = `mailto:${T.emails[0]}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(message)}`;
  $('apercu').hidden = false;
  $('apercu').textContent = `Votre messagerie s'ouvre avec le message prêt à envoyer. Si rien ne s'ouvre, copiez ce texte et envoyez-le à ${T.emails[0]}.\n\n${message}`;
};

$('illustration').hidden = !C.photosIllustration;
$('credits').innerHTML = C.credits.length ? `Photos recadrées, <a href="https://creativecommons.org/licenses/by/2.0/deed.fr">licence CC BY 2.0</a> : ${C.credits.map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join(', ')}.` : '';

// Diaporama
const doux = matchMedia('(prefers-reduced-motion: reduce)').matches;
const photos = [...tous('.diapos img')];
let n = 0, minuterie = 0;
const voir = i => { photos[n].classList.remove('on'); n = (i + photos.length) % photos.length; photos[n].classList.add('on'); };
const lecture = oui => { clearInterval(minuterie); minuterie = oui ? setInterval(() => voir(n + 1), 5500) : 0; $('pause').textContent = oui ? 'Pause' : 'Lecture'; };
$('prec').onclick = () => { voir(n - 1); if (minuterie) lecture(true); };
$('suiv').onclick = () => { voir(n + 1); if (minuterie) lecture(true); };
$('pause').onclick = () => lecture(!minuterie);
lecture(!doux);

// Menu : se réduit au défilement et souligne la section en cours
const entete = $('entete'), menu = [...tous('nav a:not(.bouton)')], cibles = menu.map(a => document.querySelector(a.hash));
const defile = () => {
  entete.classList.toggle('reduit', scrollY > 30);
  const i = cibles.findLastIndex(c => c.getBoundingClientRect().top < innerHeight * .4);
  menu.forEach((a, j) => a.classList.toggle('actif', i === j));
};
addEventListener('scroll', defile, { passive: true });
defile();
// Bouton flottant sur téléphone : masqué sur l'accueil et sur le contact
const flottant = $('flottant'), caches = new Set();
const garde = new IntersectionObserver(l => { l.forEach(e => caches[e.isIntersecting ? 'add' : 'delete'](e.target)); flottant.classList.toggle('visible', !caches.size); });
garde.observe($('accueil')); garde.observe($('contact'));

// Apparitions au défilement
if (!doux) {
  document.documentElement.classList.add('anime');
  const vus = new IntersectionObserver(l => l.forEach(({ isIntersecting, target: e }) => {
    if (!isIntersecting) return;
    vus.unobserve(e); e.classList.add('vu');
  }), { rootMargin: '0px 0px -7% 0px' });
  tous('.page h2, .page > p, .page > div > p, .grille li, .besoins div, .engagements div, .dirigeant, .fiche div, #demande, .onglets, .panneaux').forEach(e => {
    e.classList.add('eff');
    e.style.setProperty('--i', e.matches('li, dl div') ? [...e.parentNode.children].indexOf(e) % (e.matches('.grille li, .besoins div') ? 3 : 4) : 0);
    vus.observe(e);
  });
  // La photo est masquée par clip-path : on observe son bloc parent.
  const photo = $('photo-cabinet'); photo.classList.add('eff');
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { photo.classList.add('vu'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe(photo.parentNode);
}
}
