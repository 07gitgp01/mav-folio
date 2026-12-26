{
const C = CONTENU, $ = id => document.getElementById(id), tous = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// Valeur renseignée, ou libellé gris souligné si elle manque.
const val = (v, aide) => v || v === 0 ? esc(v) : `<span class="vide">${esc(aide)}</span>`;

for (const e of tous('[data-c]')) e.innerHTML = val(e.dataset.c.split('.').reduce((o, k) => o?.[k], C), e.dataset.aide);
if (C.nom) document.title = `${C.nom}, ${C.metier}`;

$('diapos').innerHTML = C.accueil.map((p, i) => `<img src="${esc(p)}" alt="" class="${i ? '' : 'on'}">`).join('');
$('chiffres').innerHTML = C.chiffres.map(c => `<div><dt>${esc(c.texte)}</dt><dd${c.nombre ? ` data-n="${+c.nombre}"` : ''}>${val(c.nombre, 'Nombre')}</dd></div>`).join('');
$('portrait').innerHTML = `<img src="${esc(C.portrait)}" alt="">`;

// Un onglet et un panneau par domaine
$('onglets').innerHTML = C.domaines.map((d, i) => `<button type="button" role="tab" id="onglet-${i}" aria-controls="panneau-${i}">${d.valide ? esc(d.titre) : val('', d.titre)}</button>`).join('');
$('panneaux').innerHTML = C.domaines.map((d, i) => `<article role="tabpanel" id="panneau-${i}" aria-labelledby="onglet-${i}">
  <div class="cadre"><img src="${esc(d.photo)}" alt=""></div>
  <div class="detail"><h3>${d.valide ? esc(d.titre) : val('', d.titre)}</h3>
  <p>${val(d.texte, "Ce qu'il fait dans ce domaine, en deux ou trois phrases.")}</p>
  <ul>${d.services.map(s => `<li>${d.servicesValides ?? d.valide ? esc(s) : val('', s)}</li>`).join('')}</ul>
  <dl><div><dt>Entreprise</dt><dd>${val(d.entreprise, 'Nom')}</dd></div><div><dt>Clients</dt><dd>${val(d.clients, 'Particuliers, entreprises, État')}</dd></div></dl>
  ${d.servicesValides ?? d.valide ? '' : `<p class="note">${d.valide ? 'Services proposés' : 'Domaine proposé en exemple'}, à confirmer.</p>`}</div></article>`).join('');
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

const ligne = ([l, html, aide]) => `<div><dt>${l}</dt><dd>${html || val('', aide)}</dd></div>`;

// Réalisations : cartes, filtre par domaine et fiche détaillée
const R = C.realisations;
$('chantiers').innerHTML = R.map((r, i) => `<li><button type="button" class="carte" data-i="${i}"><span class="cadre"><img src="${esc(r.photos[0])}" alt="" loading="lazy"></span><span class="texte"><b>${val(r.titre, 'Nom du projet')}</b><span>${val(r.domaine, 'Domaine')}, ${val(r.lieu, 'lieu')}, ${val(r.annee, 'année')}</span><span class="voir">Voir la fiche${r.exemple ? ' (exemple)' : ''}</span></span></button></li>`).join('');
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
  $('fp-domaine').innerHTML = val(r.domaine, 'Domaine') + (r.exemple ? " (photos d'exemple)" : '') + (r.photos.length > 1 ? `, ${r.photos.length} photos à faire glisser` : '');
  $('fp-titre').innerHTML = val(r.titre, 'Nom du projet');
  $('fp-texte').innerHTML = val(r.texte, 'Le besoin, ce qui a été fait et le résultat, en trois phrases.');
  $('fp-details').innerHTML = [['Lieu', r.lieu, 'Ville, pays'], ['Année', r.annee, 'Année'], ['Client', r.client, 'Nom du client'], ['Son rôle', r.role, 'Conception, suivi, entreprise générale'], ['Durée', r.duree, 'Nombre de mois'], ['Taille', r.surface, 'Surface, longueur ou budget']].map(([l, v, a]) => ligne([l, esc(v), a])).join('');
  $('fp-prec').hidden = $('fp-suiv').hidden = visibles().length < 2;
};
const voisin = d => { const l = visibles(); montrer(l[(l.indexOf(ici) + d + l.length) % l.length]); };
$('chantiers').onclick = e => { const b = e.target.closest('.carte'); if (b) { montrer(+b.dataset.i); fiche.showModal(); fiche.scrollTop = 0; } };
$('fp-prec').onclick = () => voisin(-1);
$('fp-suiv').onclick = () => voisin(1);
$('fp-fermer').onclick = () => fiche.close();
fiche.onclick = e => { if (e.target === fiche) fiche.close(); };

$('etapes').innerHTML = C.parcours.map(p => `<li><b>${val(p.annee, 'Année')}</b>${val(p.titre, p.aide)}</li>`).join('');
$('societes').innerHTML = C.entreprises.map(e => `<tr>${[['Entreprise', e.nom, "Nom de l'entreprise"], ['Domaine', e.domaine, 'Domaine'], ['Son rôle', e.role, 'Fondateur, gérant, associé'], ['Siège', e.siege, 'Ville, pays'], ['Création', e.creation, 'Année']].map(([l, v, a]) => `<td data-l="${l}">${val(v, a)}</td>`).join('')}</tr>`).join('');
$('partenaires').innerHTML = C.partenaires.length ? C.partenaires.map(esc).join(', ') : val('', 'Banques, fournisseurs, clients de référence');

const T = C.contact, lien = (h, t) => t && `<a href="${esc(h)}">${esc(t)}</a>`;
$('coordonnees').innerHTML = [
  ['Téléphone', lien('tel:' + T.telephone.replace(/[^+\d]/g, ''), T.telephone), 'Numéro'],
  ['WhatsApp', lien('https://wa.me/' + T.whatsapp.replace(/\D/g, ''), T.whatsapp), 'Numéro avec indicatif'],
  ['E-mail', lien('mailto:' + T.email, T.email), 'Adresse e-mail'],
  ['Adresse', esc(T.adresse), 'Adresse du bureau'],
  ['Horaires', esc(T.horaires), 'Jours et heures'],
  ['LinkedIn', /^https:/.test(T.linkedin) && lien(T.linkedin, 'Voir son profil'), 'Lien du profil']].map(ligne).join('');

// Demande guidée : compose un message pour WhatsApp ou l'e-mail, rien n'est enregistré
const numero = T.whatsapp.replace(/\D/g, ''), demande = $('demande');
$('sujets').insertAdjacentHTML('beforeend', C.affaires.map((a, i) => `<label><input type="radio" name="sujet" value="${i}"${i ? '' : ' checked'}><span>${esc(a.titre)}</span></label>`).join(''));
const sujet = () => C.affaires[demande.elements.sujet.value];
const aider = () => { $('d-aide').textContent = 'À préciser : ' + sujet().aide.charAt(0).toLowerCase() + sujet().aide.slice(1); };
$('sujets').onchange = aider;
aider();
$('envois').innerHTML = [numero && ['wa', 'Envoyer sur WhatsApp'], T.email && ['mail', 'Envoyer par e-mail']].filter(Boolean).map(([v, t]) => `<button class="bouton" value="${v}">${t}</button>`).join('') || '<button class="bouton" value="voir">Préparer le message</button>';
demande.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(demande), champ = k => (d.get(k) || '').trim(), par = e.submitter?.value || $('envois').firstChild.value;
  const objet = sujet().titre, message = `Bonjour, je suis ${champ('nom')}${champ('lieu') ? ` (${champ('lieu')})` : ''}.\nObjet : ${objet}\n\n${champ('texte')}`;
  if (par === 'wa') return void window.open(`https://wa.me/${numero}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  if (par === 'mail') { location.href = `mailto:${T.email}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(message)}`; return; }
  $('apercu').hidden = false;
  $('apercu').textContent = message + "\n\nMaquette : ce message n'est pas envoyé. Il partira sur WhatsApp ou par e-mail dès que ses contacts seront ajoutés.";
};

$('profil').innerHTML = [['Langues', C.langues, 'Langues parlées'], ['Valeurs', C.valeurs, 'Ce qui guide son travail']].map(([l, v, a]) => ligne([l, esc(v), a])).join('');
$('credits').innerHTML = C.credits.length ? `Photos recadrées, <a href="https://creativecommons.org/licenses/by/2.0/deed.fr">licence CC BY 2.0</a> : ${C.credits.map(([n, u]) => `<a href="${esc(u)}">${esc(n)}</a>`).join(', ')}.` : '';
$('maquette').hidden = !document.querySelector('main .vide');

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
  const compte = e => { const fin = +e.dataset.n, t0 = performance.now(); const pas = t => { const k = Math.min(1, (t - t0) / 1600); e.textContent = Math.round(fin * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
  const vus = new IntersectionObserver(l => l.forEach(({ isIntersecting, target: e }) => {
    if (!isIntersecting) return;
    vus.unobserve(e); e.classList.add('vu'); e.classList.remove('attend');
    e.querySelectorAll('[data-n]').forEach(compte);
  }), { rootMargin: '0px 0px -7% 0px' });
  vus.observe($('chiffres'));
  tous('.page h2, .page > p, .page > div > p, .grille li, .etapes li, .fiche div, #demande, tbody tr, .onglets, .panneaux').forEach(e => {
    e.classList.add('eff');
    e.style.setProperty('--i', e.matches('li, dl div, tr') ? [...e.parentNode.children].indexOf(e) % (e.matches('.grille li') ? 3 : 5) : 0);
    vus.observe(e);
  });
  // La photo est masquée par clip-path : on observe son bloc parent.
  const photo = $('portrait'); photo.classList.add('eff');
  new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { photo.classList.add('vu'); o.disconnect(); } }, { rootMargin: '0px 0px -25% 0px' }).observe(photo.parentNode);
  $('etapes').classList.add('attend'); vus.observe($('etapes'));
}
}
