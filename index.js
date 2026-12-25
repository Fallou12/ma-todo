const taches = [
  { id: 101, titre: 'Faire les courses', faite: false },
  { id: 102, titre: 'Répondre aux e-mails', faite: true },
  { id: 103, titre: 'Arroser les plantes', faite: false },
];

// Retire de la liste la tâche portant cet id.
// Renvoie true si elle a été supprimée, false si aucun id ne correspond.
function supprimerTache(id, liste = taches) {
  const index = liste.findIndex((tache) => tache.id === id);
  if (index === -1) return false;
  liste.splice(index, 1);
  return true;
}

function compterRestantes(liste = taches) {
  return liste.filter(({ faite }) => !faite).length;
}

function afficherTaches(liste = taches) {
  console.log('Ma liste de tâches :');
  liste.forEach(({ titre, faite }, i) => {
    console.log(`${i + 1}. [${faite ? 'x' : ' '}] ${titre}`);
  });
  console.log(`Tâches restantes : ${compterRestantes(liste)}`);
}

if (require.main === module) {
  afficherTaches();
}

module.exports = { taches, supprimerTache, compterRestantes, afficherTaches };
