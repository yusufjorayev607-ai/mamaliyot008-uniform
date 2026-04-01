const body = document.querySelector('body')
const lightBtn = document.getElementById('btn-light')
const darcBtn = document.getElementById('btn-dark')

	const modeLocal = localStorage.getItem('mode')

	if (modeLocal) {
		body.classList.add('darkbody')
		darcBtn.classList.toggle('hidden')
		lightBtn.classList.toggle('hidden')
	}

	const toggoleModeBtn = () => {
		darcBtn.classList.toggle('hidden')
		lightBtn.classList.toggle('hidden')
		body.classList.toggle('darkbody')
	}

	lightBtn.addEventListener('click', () => {
		toggoleModeBtn()
		localStorage.setItem('mode', '')
	})

	darcBtn.addEventListener('click', () => {
		toggoleModeBtn()
		localStorage.setItem('mode', 'darkbody')
	})
