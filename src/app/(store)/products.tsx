import ProductCard, { Product } from '@/components/productCard'
import { Colors, Palette } from '@/constants/theme'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const PRODUCTS: Product[] = [
    { id: 'p1', name: '모둠 빵 세트', status: 'selling', closeTime: '21:30', stock: 5, origin: 13000, price: 5900 },
    { id: 'p2', name: '크루아상 세트', status: 'selling', closeTime: '21:00', stock: 3, origin: 9000, price: 4500 },
    { id: 'p3', name: '치아바타 3종', status: 'soldout', closeTime: '20:00', stock: 0, origin: 6000, price: 3300 },
    { id: 'p4', name: '에그타르트', status: 'hidden', closeTime: '-', stock: 0, origin: 0, price: 2700 },
]

const FILTERS = [
    { key: 'all', label: '전체' },
    { key: 'selling', label: '판매 중' },
    { key: 'soldout', label: '품절' },
    { key: 'hidden', label: '숨김' },
] as const

type FilterKey = (typeof FILTERS)[number]['key']

export default function StoreProductsScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()

    const insets = useSafeAreaInsets()
    const [filter, setFilter] = useState<FilterKey>('all')

    const counts: Record<FilterKey, number> = {
        all: PRODUCTS.length,
        selling: PRODUCTS.filter((p) => p.status === 'selling').length,
        soldout: PRODUCTS.filter((p) => p.status === 'soldout').length,
        hidden: PRODUCTS.filter((p) => p.status === 'hidden').length,
    }

    const visible = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.status === filter)

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <Text style={s.title}>내 상품</Text>
                <TouchableOpacity
                    style={s.addBtn}
                    activeOpacity={0.85}
                    onPress={() => router.push('/(store)/addProduct' as any)}
                >
                    <Text style={s.addBtnPlus}>+</Text>
                    <Text style={s.addBtnText}>상품 등록</Text>
                </TouchableOpacity>
            </View>

            <View style={s.filterRow}>
                {FILTERS.map((f) => {
                    const on = f.key === filter
                    return (
                        <TouchableOpacity
                            key={f.key}
                            activeOpacity={0.8}
                            onPress={() => setFilter(f.key)}
                            style={[s.chip, on ? s.chipOn : s.chipOff]}
                        >
                            <Text style={[s.chipText, on ? s.chipTextOn : s.chipTextOff]}>
                                {f.label} {counts[f.key]}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
                {visible.map((p) => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        onPress={() => router.push(`/(store)/addProduct` as any)}
                    />
                ))}
            </ScrollView>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: C.bg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 22,
        paddingTop: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: C.text,
        letterSpacing: -0.6,
    },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: C.green,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 13,
        shadowColor: C.green,
        shadowOpacity: 0.25,
        shadowRadius: 16,
        shadowOffset: { width: 0, height: 8 },
        elevation: 5,
    },
    addBtnPlus: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '800',
        lineHeight: 15,
    },
    addBtnText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 9,
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 4,
    },
    chip: {
        paddingHorizontal: 22,
        paddingVertical: 8,
        borderRadius: 10,
    },
    chipOn: {
        backgroundColor: C.green,
    },
    chipOff: {
        backgroundColor: C.field,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    chipTextOn: {
        color: '#fff',
        fontWeight: '700',
    },
    chipTextOff: {
        color: C.label,
    },
    list: {
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 18,
        gap: 13,
    },
})
