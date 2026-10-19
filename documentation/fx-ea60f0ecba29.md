# template.config · template.config

ID: fx-ea60f0ecba29

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
template.config · template.config. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Navigation & overlays / Navigation and menu animations.

## Original source and attribution
[Minimalistic-main/template.config.js:1](../source-references/Minimalistic-main/template.config.js) (through line 154). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. transition: '300',

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-ea60f0ecba29/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-ea60f0ecba29/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
import path from 'path'
const projectName = path.basename(path.resolve()).toLowerCase()

const isProduction = process.env.NODE_ENV === 'production'
const isWp = process.argv.includes('--wp')

export default {
	lang: 'en',
	vscode: {
		settings: true,
		snippets: true,
	},
	devcomponents: {
		enable: false,
		filename: '_components.html',
	},
	newpage: {
		copyfromindex: false,
		usetemplate: 'main',
	},
	git: {
		repo: ``,
		branch: `main`,
	},
	navpanel: {
		dev: false,
		build: false,
		position: 'left',
		color: '#ffffff',
		background: 'rgba(51, 51, 51, 0.5)',
		transition: '300',
	},
	statistics: {
		enable: false,
		showonbuild: false,
	},
	server: {
		path: './',
		isassets: false,
		buildforlocal: false,
		copyfiles: true,
		version: true,
		hostname: 'localhost',
		port: '1111',
	},
	html: {
		beautify: {
			enable: true,
			indent: 'tab',
		},
	},
	styles: {
		tailwindcss: false,
		pxtorem: true,
		critical: false,
		codesplit: true,
		devfiles: true,
	},
	fonts: {
		iconsfont: false,
		download: false,
	},
	images: {
		svgsprite: false,
		optimize: {
			enable: false,
			edithtml: true,
			sizes: [600, 1200],
			dpi: [],
			attrignore: 'data-anim-image-ignore',
			modernformat: {
				enable: true,
				type: 'webp', // webp / avif
				only: true,
				quality: 80,
			},
			jpeg: {
				quality: 80,
			},
			png: {
				quality: 80,
			},
		},
	},
	js: {
		hotmodules: true,
		devfiles: true,
		bundle: {
			// Bundles everything into one JS and one CSS file
			// regardless of the settings
			// styles -> codesplit
			enable: true,
		},
		react: false,
		vue: false,
	},
	php: {
		enable: false,
		base: './src/php/',
		hostname: 'localhost',
		port: '1110',
		binary: 'C:\\php\\php.exe',
		ini: 'template_modules/assets/php.ini',
	},
	pug: {
		enable: false,
	},
	ftp: {
		host: '127.0.0.1',
		port: 21,
		remoteDir: `/www/.../${projectName}`,
		user: 'root',
		password: '123456',
	},
	logger: {
		// Build logs in the terminal
		terminal: true,
		// Module logs in the browser console
		console: {
			enable: true,
			removeonbuild: true,
		},
	},
	projectpage: {
		enable: false,
		projectname: '',
		template: 'src/projectpage/projectpage.html',
		outfilename: '',
	},
	aliases: {
		// HTML / SCSS / JS components
		'@components': 'src/components',
		// Scripts
		'@js': 'src/js',
		// Styles
		'@styles': 'src/styles',
		// Media & files
		'@fonts': 'src/assets/fonts',
		'@img':
			isWp && !isProduction
				? 'src/wp-content/themes/anim-theme/assets/img'
				: 'src/assets/img',
		'@video': 'src/assets/video',
		'@files': 'src/files',
		// Other
		'@pug': 'src/pug',
	},
	coffee: {
		enable: false,
		text: `(!!)Stop working, take a break ☕️`,
		interval: 30,
	},
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-ea60f0ecba29/SKILL.md).
