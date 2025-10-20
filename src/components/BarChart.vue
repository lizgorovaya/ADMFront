<template>
  <div>
    <h3 class="font-bold mb-2">{{ title }}</h3>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { Chart, registerables } from 'chart.js'
Chart.register(...registerables)

const props = defineProps({
  data: Array,
  labelKey: String,
  valueKey: String,
  title: String,
  color: String
})

const canvas = ref(null)
let chartInstance = null

onMounted(() => {
  drawChart()
})

watch(() => props.data, () => {
  drawChart()
})

function drawChart() {
  if (chartInstance) chartInstance.destroy()
  chartInstance = new Chart(canvas.value, {
    type: 'bar',
    data: {
      labels: props.data.map(item => item[props.labelKey]),
      datasets: [{
        label: props.title,
        data: props.data.map(item => item[props.valueKey]),
        backgroundColor: props.color
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  })
}
</script>
