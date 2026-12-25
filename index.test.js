const { test } = require('node:test');
const assert = require('node:assert/strict');
const { taches, supprimerTache, compterRestantes, afficherTaches } = require('./index');

// Chaque test travaille sur sa propre copie pour rester indépendant.
const copie = () => taches.map((tache) => ({ ...tache }));

function capturerAffichage(t, liste) {
  const log = t.mock.method(console, 'log', () => {});
  afficherTaches(liste);
  const lignes = log.mock.calls.map((appel) => appel.arguments[0]);
  log.mock.restore();
  return lignes;
}

test('chaque tâche a un id unique', () => {
  const ids = taches.map(({ id }) => id);
  assert.ok(ids.every(Number.isInteger));
  assert.equal(new Set(ids).size, taches.length);
});

test('supprimerTache retire la tâche correspondante', () => {
  const liste = copie();
  assert.equal(supprimerTache(102, liste), true);
  assert.deepEqual(liste.map(({ id }) => id), [101, 103]);
});

test('un id inconnu renvoie false sans rien modifier', () => {
  const liste = copie();
  assert.equal(supprimerTache(999, liste), false);
  assert.deepEqual(liste, taches);
});

test("la position dans la liste n'est pas un id", () => {
  const liste = copie();
  assert.equal(supprimerTache(1, liste), false);
  assert.equal(liste.length, taches.length);
});

test("les ids restent stables après une suppression", () => {
  const liste = copie();
  supprimerTache(101, liste);
  assert.equal(supprimerTache(103, liste), true);
  assert.deepEqual(liste.map(({ id }) => id), [102]);
});

test('le nombre de tâches restantes suit la suppression', () => {
  const liste = copie();
  assert.equal(compterRestantes(liste), 2);
  supprimerTache(101, liste);
  assert.equal(compterRestantes(liste), 1);
});

test("l'affichage reflète la liste à jour", (t) => {
  const liste = copie();
  supprimerTache(101, liste);
  assert.deepEqual(capturerAffichage(t, liste), [
    'Ma liste de tâches :',
    '1. [x] Répondre aux e-mails',
    '2. [ ] Arroser les plantes',
    'Tâches restantes : 1',
  ]);
});

test('sans liste en argument, supprimerTache agit sur taches', () => {
  assert.equal(supprimerTache(103), true);
  assert.deepEqual(taches.map(({ id }) => id), [101, 102]);
});
