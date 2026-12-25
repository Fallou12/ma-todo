const taches = [
  { titre: 'Faire les courses', faite: false },
  { titre: 'Répondre aux e-mails', faite: true },
  { titre: 'Arroser les plantes', faite: false },
];

console.log('Ma liste de tâches :');
taches.forEach(({ titre, faite }, i) => {
  console.log(`${i + 1}. [${faite ? 'x' : ' '}] ${titre}`);
});

const restantes = taches.filter(({ faite }) => !faite).length;
console.log(`Tâches restantes : ${restantes}`);
