import { getNativeModule } from '@valenced/modules/native'
import { Alert } from 'react-native'

interface SoundManager {
	prepare(
		url: string,
		category: string,
		id: number,
		callback: (error: unknown, sound?: { duration: number }) => void,
	): void
	play(id: number): Promise<unknown> | unknown
	stop(id: number): void
}

const DEFAULT_URL =
	'https://raw.githubusercontent.com/Rico040/meine-themen/master/sounds/discordo-discord.mp3'
const SOUND_ID = 6970

let timeoutId: ReturnType<typeof setTimeout> | null = null
let isPlaying = false

const fail = (reason: unknown) =>
	Alert.alert('LoginSound could not play', typeof reason === 'string' ? reason : String((reason as any)?.message ?? JSON.stringify(reason)))

export function stopSound() {
	if (timeoutId != null) clearTimeout(timeoutId)
	timeoutId = null
	if (isPlaying) getNativeModule<SoundManager>('DCDSoundManager')!.stop(SOUND_ID)
	isPlaying = false
}

/** Plays the sound at [url], or the default one. Every failure is shown, so a silent phone can be diagnosed. */
export function playSound(url?: string) {
	try {
		const SoundManager = getNativeModule<SoundManager>('DCDSoundManager')!
		stopSound()
		timeoutId = setTimeout(() => fail('The sound did not load within 15 seconds.'), 15000)

		SoundManager.prepare(url || DEFAULT_URL, 'music', SOUND_ID, async (error, sound) => {
			stopSound()
			if (!sound) return fail(error ?? 'The sound did not load.')

			try {
				isPlaying = true
				await SoundManager.play(SOUND_ID)
				timeoutId = setTimeout(stopSound, sound.duration)
			} catch (e) {
				fail(e)
			}
		})
	} catch (e) {
		fail(e)
	}
}
