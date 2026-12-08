import { Design } from '@valenced/discord/design'
import { ScrollView, View } from 'react-native'
import { pickSound } from './pick'
import { playSound } from './sound'
import { getSettingsStorage } from './storage'

export default function Settings() {
	const storage = getSettingsStorage()
	const settings = storage.use()

	return (
		<ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
			<Design.TextInput
				label="Sound URL"
				description="Leave empty to use the default sound. Applies after a restart. Uploads go to catbox.moe, where anyone with the link can play them."
				placeholder="https://link.to/sound.mp3"
				value={settings?.customUrl ?? ''}
				onChange={(value: string) => {
					storage.set({ customUrl: value })
				}}
			/>
			<View style={{ paddingTop: 16, gap: 8 }}>
				<Design.Button
					variant="secondary"
					text="Upload from device"
					onPress={async () => {
						const url = await pickSound()
						if (url) storage.set({ customUrl: url })
					}}
				/>
				<Design.Button variant="secondary" text="Test sound" onPress={() => playSound(settings?.customUrl)} />
			</View>
		</ScrollView>
	)
}
