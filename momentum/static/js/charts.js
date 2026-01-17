Chart.defaults.color = '#aaa';
Chart.defaults.font.family = 'F1';

new Chart(momentumChart, {
  type: 'line',
  data: {
    labels: rounds,
    datasets: [{
      data: momentum,
      borderColor: '#e10600',
      backgroundColor: 'rgba(225,6,0,0.2)',
      tension: 0.45,
      fill: true
    }]
  },
  options: { plugins: { legend: { display: false } } }
});

new Chart(positionChart, {
  type: 'line',
  data: {
    labels: rounds,
    datasets: [{
      data: positions,
      borderColor: '#00e5ff',
      tension: 0.3
    }]
  },
  options: {
    scales: { y: { reverse: true } },
    plugins: { legend: { display: false } }
  }
});

new Chart(momentumCtx, {
  type: 'line',
  data: {
    labels: rounds,
    datasets: [{
      data: momentum,
      borderColor: '#E10600',
      fill: true,
      tension: 0.45
    }]
  }
});

new Chart(sectorCtx, {
  type: 'bar',
  data: {
    labels: rounds,
    datasets: [
      { label: 'S1', data: sectors.map(s => s[0]), backgroundColor: '#FFD700' },
      { label: 'S2', data: sectors.map(s => s[1]), backgroundColor: '#00D2BE' },
      { label: 'S3', data: sectors.map(s => s[2]), backgroundColor: '#E10600' }
    ]
  },
  options: { stacked: true }
});


new Chart(tyreCtx, {
  type: 'bar',
  data: {
    datasets: stints.map((s, i) => ({
      label: `R${i+1}`,
      data: s.map(l => ({
        x: [l.LapNumber - 1, l.LapNumber],
        y: 0
      })),
      backgroundColor: compoundColor(l.Compound)
    }))
  },
  options: { indexAxis: 'y' }
});

new Chart(compareCtx, {
  type: 'line',
  data: {
    labels: rounds,
    datasets: [
      { label: driverA, data: comparison.map(c => c[0]), borderColor: '#E10600' },
      { label: driverB, data: comparison.map(c => c[1]), borderColor: '#00D2BE' }
    ]
  }
});

