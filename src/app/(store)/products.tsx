import ProductCard, { Product } from '@/components/productCard'
import { Colors, Palette } from '@/constants/theme'
import { getToken } from '@/lib/auth'
import { useFocusEffect, useRouter } from 'expo-router'
import { useCallback, useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const API_URL = process.env.EXPO_PUBLIC_API_URL

function formatTime(dateStr: string) {
    const d = new Date(dateStr)
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

function mapProduct(p: any): Product {
    return {
        id: p.id,
        name: p.name,
        status: p.stock > 0 ? 'selling' : 'soldout',
        closeTime: formatTime(p.expiresAt),
        stock: p.stock,
        origin: p.originalPrice,
        price: p.discountPrice,
        imageUrl: p.imageUrl ?? undefined,
    }
}

const FILTERS = [
    { key: 'all', label: '전체' },
    { key: 'selling', label: '판매 중' },
    { key: 'soldout', label: '품절' },
] as const

type FilterKey = (typeof FILTERS)[number]['key']

export default function StoreProductsScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const router = useRouter()
    const insets = useSafeAreaInsets()

    const [products, setProducts] = useState<Product[]>([])
    const [filter, setFilter] = useState<FilterKey>('all')

    const fetchProducts = async () => {
        const token = await getToken()
        const res = await fetch(`${API_URL}/stores/my`, {
            headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        setProducts((data.products ?? []).map(mapProduct))
    }

    useFocusEffect(useCallback(() => { fetchProducts() }, []))

    const counts: Record<FilterKey, number> = {
        all: products.length,
        selling: products.filter((p) => p.status === 'selling').length,
        soldout: products.filter((p) => p.status === 'soldout').length,
    }

    const visible = filter === 'all' ? products : products.filter((p) => p.status === filter)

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
                {visible.length === 0 && (
                    <Text style={s.empty}>상품이 없어요</Text>
                )}
                {visible.map((p) => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        onPress={() => router.push('/(store)/addProduct' as any)}
                        onDelete={async (id) => {
                            const token = await getToken()
                            await fetch(`${API_URL}/products/${id}`, {
                                method: 'DELETE',
                                headers: { Authorization: `Bearer ${token}` },
                            })
                            setProducts((list) => list.filter((x) => x.id !== id))
                        }}
                    />
                ))}
            </ScrollView>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    safe: { flex: 1, backgroundColor: C.bg },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 22,
        paddingTop: 8,
    },
    title: { fontSize: 24, fontWeight: '800', color: C.text, letterSpacing: -0.6 },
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
    addBtnPlus: { color: '#fff', fontSize: 15, fontWeight: '800', lineHeight: 15 },
    addBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
    filterRow: {
        flexDirection: 'row',
        gap: 9,
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 4,
    },
    chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 10 },
    chipOn: { backgroundColor: C.green },
    chipOff: { backgroundColor: C.field },
    chipText: { fontSize: 13, fontWeight: '600' },
    chipTextOn: { color: '#fff', fontWeight: '700' },
    chipTextOff: { color: C.label },
    list: { paddingHorizontal: 22, paddingTop: 16, paddingBottom: 18, gap: 13 },
    empty: { textAlign: 'center', color: C.placeholder, marginTop: 40, fontSize: 14 },
})
