// Connecting the module
import 'inputmask/dist/inputmask.min.js'

function inputMask() {
	const inputMasks = document.querySelectorAll('input[data-anim-input-mask]')
	inputMasks.forEach(inputMask => {
		Inputmask({ mask: `${inputMask.dataset.animInputMask}` }).mask(inputMask)
	})
}
document.querySelector('input[data-anim-input-mask]')
	? window.addEventListener('load', inputMask)
	: null
