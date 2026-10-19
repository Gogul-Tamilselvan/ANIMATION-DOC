// Import "Freelancer’s Halls" functionality
import { isMobile, ANIM } from '@js/common/functions.js'

/*
Template documentation: https://www.lightgalleryjs.com/docs/
Plugin documentation: https://www.lightgalleryjs.com/docs/
Snippet (HTML):
*/

// Import the base functionality set
import lightGallery from 'lightgallery'
const KEY = '7EC452A9-0CFD441C-BD984C7C-17C8456E'

// Plugins
// lgZoom, lgAutoplay, lgComment, lgFullscreen, lgHash, lgPager, lgRotate, lgShare, lgThumbnail, lgVideo, lgMediumZoom
// import lgThumbnail from 'lightgallery/plugins/thumbnail/lg-thumbnail.min.js'
// import lgZoom from 'lightgallery/plugins/zoom/lg-zoom.min.js'

// Base styles
import './assets/lightgallery.css'

// Add-on styles
// import './assets/lg-transitions.css';
// import './assets/lg-thumbnail.css';
// import './assets/lg-video.css';
// import './assets/lg-autoplay.css';
// import './assets/lg-zoom.css';
// import './assets/lg-pager.css';
// import './assets/lg-fullscreen.css';
// import './assets/lg-share.css';
// import './assets/lg-comments.css';
// import './assets/lg-rotate.css';
// import './assets/lg-medium-zoom.css';
// import './assets/lg-relative-caption.css';

// All styles
// import './assets/lightgallery-bundle.css';

/*
const galleries = document.querySelectorAll('[data-anim-gallery]');
if (galleries.length) {
	galleries.forEach(gallery => {
		lightGallery(gallery, {
			// plugins: [lgZoom, lgThumbnail],
			licenseKey: KEY,
			speed: 500,
		});
	});
}
*/

// Run
function initGallery() {
	if (document.querySelector('[data-anim-gallery]')) {
		const gallery = new lightGallery(
			document.querySelector('[data-anim-gallery]'),
			{
				// plugins: [lgZoom, lgThumbnail],
				licenseKey: KEY,
				selector: 'a',
				speed: 500,
			}
		)
	}
}

// IMPORTANT: pass the function reference, don't call it here
window.addEventListener('load', initGallery)
