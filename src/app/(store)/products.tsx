import { Colors, Palette } from '@/constants/theme'
import { StyleSheet, Text, useColorScheme, View } from 'react-native'

export default function StoreProductsScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    return (
        <View style={s.safe}>
            <Text style={s.title}>상품 관리</Text>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: '700', color: C.text },
})
