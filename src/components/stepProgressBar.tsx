import { Colors, Palette } from '@/constants/theme'
import { StyleSheet, useColorScheme, View } from 'react-native'

type Props = {
    total: number
    current: number
}

export default function StepProgressBar({ total, current }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)

    return (
        <View style={s.progressRow}>
            {Array.from({ length: total }).map((_, i) => (
                <View key={i} style={[s.progressBar, i < current ? s.progressOn : s.progressOff]} />
            ))}
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    progressRow: {
        flexDirection: 'row',
        gap: 7,
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    progressBar: {
        flex: 1,
        height: 4,
        borderRadius: 2,
    },
    progressOn: {
        backgroundColor: C.green,
    },
    progressOff: {
        backgroundColor: C.border,
    },
})
