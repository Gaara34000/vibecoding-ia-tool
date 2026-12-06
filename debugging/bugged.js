// Script bugge pour le Projet 01
// Calcule la moyenne des temps (en minutes) par categorie de tache

const taskGroups = [
  { name: "Frontend", durations: [25, 30, 15] },
  { name: "Backend API", durations: [40, 20, 35] },
  { name: "Tests", durations: [] }
];

function computeAverage(values) {
  let total = 0;
  for (let index = 0; index < values.length; index++) {
    total += values[index];
  }
  return total / values.length;
}

function displaySummaries(groups) {
  for (let i = 0; i <= groups.length; i++) {
    const group = groups[i];
    const average = computeAverage(group.durations);
    console.log(`${group.name} -> Moyenne : ${average.toFixed(1)} min`);
  }
}

displaySummaries(taskGroups);
