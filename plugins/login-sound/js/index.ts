import Settings from './Settings'
import { playSound, stopSound } from './sound'
import { getSettingsStorage } from './storage'

export default plugin({
	SettingsComponent: Settings,

	async start({ cleanup }) {
		cleanup(stopSound)

		const settings = await getSettingsStorage().get()
		playSound(settings.customUrl)
	},
})
