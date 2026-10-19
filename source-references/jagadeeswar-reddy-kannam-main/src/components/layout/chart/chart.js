// Import "Freelancer’s Halls" functionality
import {
	addTouchAttr,
	bodyLockStatus,
	bodyLockToggle,
	ANIM,
} from '@js/common/functions.js'

import Chart from 'chart.js/auto'

import './chart.scss'

function chartInit() {
	const chartItem = document.querySelector('[data-anim-chart]')

	const labels = ['January', 'February', 'March', 'April', 'May', 'June']
	const data = {
		labels,
		datasets: [
			{
				label: 'Dataset #1',
				data: [1, 5, 8, 2, 10, 3, 4],
				borderColor: 'blue',
				backgroundColor: 'blue',
			},
			{
				label: 'Dataset #2',
				data: [7, 4, 12, 15, 2, 8, 5],
				borderColor: 'yellow',
				backgroundColor: 'yellow',
			},
		],
	}

	new Chart(chartItem, {
		type: 'line',
		data,
		options: {
			responsive: true,
			plugins: {
				legend: {
					position: 'bottom',
				},
				title: {
					display: true,
					text: 'Chart example',
				},
			},
		},
	})
}

document.querySelector('[data-anim-chart]')
	? window.addEventListener('load', chartInit)
	: null
