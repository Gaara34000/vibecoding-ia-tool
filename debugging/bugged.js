// Script corrige pour le Projet 01
// Calcule la moyenne des temps (en minutes) par categorie de tache

const taskGroups = [
  { name: "Frontend", durations: [25, 30, 15] },
  { name: "Backend API", durations: [40, 20, 35] },
  { name: "Tests", durations: [] }
];

function computeAverage(values) {
  if (values.length === 0) {
    return null;
  }

  let total = 0;
  for (let index = 0; index < values.length; index++) {
    total += values[index];
  }
  return total / values.length;
}

function displaySummaries(groups) {
  for (const group of groups) {
    const average = computeAverage(group.durations);
    const result = average === null ? "Aucune donnée" : `${average.toFixed(1)} min`;
    console.log(`${group.name} -> Moyenne : ${result}`);
  }
}

displaySummaries(taskGroups);
