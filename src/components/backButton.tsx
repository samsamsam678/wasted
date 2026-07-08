import { Colors, Palette } from '@/constants/theme'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native'

export default function BackButton() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()

    return (
        <View style={s.backRow}>
            <TouchableOpacity style={s.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
                <Ionicons name="chevron-back" size={24} color={C.text} />
            </TouchableOpacity>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    backRow: {
        paddingHorizontal: 24,
        paddingTop: 60,
    },
    backBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: C.field,
        justifyContent: 'center',
        alignItems: 'center',
    },
})
