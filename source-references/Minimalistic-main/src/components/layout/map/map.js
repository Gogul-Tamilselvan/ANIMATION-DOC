// Import  functionality
import { ANIM } from '@js/common/functions.js'

// Import the add-on
import { Loader } from '@googlemaps/js-api-loader'

// Import settings
import { MAP_STYLES, BREAKPOINTS, MAP_KEY } from './_settings.js'

import './map.scss'

function mapInit() {
	const SELECTORS = {
		section: '[data-anim-map]',
		marker: '[data-anim-map-marker]',
		map: '[data-anim-map-body]',
	}

	const $sections = document.querySelectorAll(SELECTORS.section)
	if (!$sections.length) return

	const loadMap = async onLoad => {
		const loader = new Loader({
			apiKey: MAP_KEY,
			version: 'weekly',
			libraries: ['places'],
		})

		try {
			const { Map } = await loader.importLibrary('maps')
			const { AdvancedMarkerElement } = await loader.importLibrary('marker')
			const Core = await loader.importLibrary('core')
			onLoad({ Map, AdvancedMarkerElement, Core })
		} catch (e) {
			ANIM('_ANIM_MAP_ERROR')
			console.log(e)
		}
	}

	const initMap = async ({
		api,
		lng,
		lat,
		markersData,
		zoom,
		maxZoom,
		$map,
	}) => {
		const mapOptions = {
			maxZoom,
			zoom,
			mapTypeControl: false,
			styles: MAP_STYLES,
			center: { lat, lng },
			disableDefaultUI: true,
			mapId: 'DEMO_MAP_ID',
		}

		const map = new api.Map($map, mapOptions)

		const markerDesktopSize = { width: 40, height: 57 }
		const markerMobileSize = { width: 30, height: 42 }

		// Marker size
		const markerSize =
			window.innerWidth < BREAKPOINTS.tablet
				? markerMobileSize
				: markerDesktopSize

		const markers = await markersData.map(
			({ lat, lng, icon, title, markerZoom, markerPopup }) => {
				let image
				if (icon) {
					image = document.createElement('img')
					image.src = icon
				}

				const marker = new api.AdvancedMarkerElement({
					map,
					title: title,
					gmpClickable: true,
					position: new api.Core.LatLng(lat, lng),
					content: icon ? image : null,
				})

				marker.addEventListener('gmp-click', () => {
					markerZoom.enable ? map.setZoom(+markerZoom.value || 10) : null

					if (markerPopup.enable && window.animPopup) {
						window.animPopup.open(markerPopup.value)
					}

					map.panTo(marker.position)
				})

				return marker
			}
		)

		return map
	}

	loadMap(api => {
		$sections.forEach($section => {
			const $maps = $section.querySelectorAll(SELECTORS.map)
			if (!$maps.length) return

			$maps.forEach($map => {
				const $markers = $map.parentElement.querySelectorAll(SELECTORS.marker)

				const markersData = Array.from($markers).map($marker => ({
					lng: parseFloat($marker.dataset.animMapLng) || 0,
					lat: parseFloat($marker.dataset.animMapLat) || 0,
					icon: $marker.dataset.animMapIcon,
					title: $marker.dataset.animMapTitle,
					markerZoom: {
						enable: $marker.hasAttribute('data-anim-map-marker-zoom'),
						value: $marker.dataset.animMapMarkerZoom,
					},
					markerPopup: {
						enable: $marker.hasAttribute('data-anim-map-marker-popup'),
						value: $marker.dataset.animMapMarkerPopup,
					},
				}))

				const map = initMap({
					api,
					$map,
					lng: parseFloat($map.dataset.animMapLng) || 0,
					lat: parseFloat($map.dataset.animMapLat) || 0,
					zoom: parseFloat($map.dataset.animMapZoom) || 6,
					maxZoom: parseFloat($map.dataset.animMapMaxZoom) || 18,
					markersData,
				})
			})
		})
	})
}

document.querySelector('[data-anim-map]')
	? window.addEventListener('load', mapInit)
	: null
