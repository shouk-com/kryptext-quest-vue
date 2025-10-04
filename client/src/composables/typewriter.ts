import { ref, watch } from 'vue'

export function useTypewriter(text: () => string, speed = 40) {
	const displayText = ref('')
	let index = 0
	let timer: number | null = null

	const startTyping = () => {
		displayText.value = ''
		index = 0
		if (timer) clearInterval(timer)

		timer = window.setInterval(() => {
			if (index < text().length) {
				displayText.value += text()[index]
				index++
			} else {
				if (timer) clearInterval(timer)
			}
		}, speed)
	}

	// Watch for changes in the input text (e.g., new room)
	watch(
		text,
		() => {
			startTyping()
		},
		{ immediate: true },
	)

	return { displayText }
}
