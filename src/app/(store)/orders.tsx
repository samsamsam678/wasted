import StoreOrderCard, { Reservation, ReservationStatus } from '@/components/storeOrderCard'
import { Colors, Palette } from '@/constants/theme'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const RESERVATIONS: Reservation[] = [
    { id: 'r1', customer: '김민지', pickupTime: '21:30', product: '모둠 빵 세트', qty: 1, price: 5900, status: 'waiting' },
    { id: 'r2', customer: '이서준', pickupTime: '21:00', product: '크루아상 세트', qty: 2, price: 9000, status: 'waiting' },
    { id: 'r3', customer: '박하늘', pickupTime: '20:30', product: '에그타르트', qty: 3, price: 8100, status: 'confirmed' },
    { id: 'r4', customer: '최도윤', pickupTime: '20:00', product: '치아바타 3종', qty: 1, price: 3300, status: 'confirmed' },
]

const FILTERS: { key: 'all' | ReservationStatus; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'waiting', label: '대기' },
    { key: 'confirmed', label: '확정' },
    { key: 'done', label: '완료' },
]

export default function StoreOrdersScreen() {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const s = styles(C)
    const insets = useSafeAreaInsets()

    const [reservations, setReservations] = useState(RESERVATIONS)
    const [filter, setFilter] = useState<'all' | ReservationStatus>('all')

    const counts = {
        all: reservations.length,
        waiting: reservations.filter((r) => r.status === 'waiting').length,
        confirmed: reservations.filter((r) => r.status === 'confirmed').length,
        done: reservations.filter((r) => r.status === 'done').length,
    }

    const newCount = counts.waiting

    const visible = filter === 'all' ? reservations : reservations.filter((r) => r.status === filter)

    const accept = (id: string) => {
        setReservations((list) =>
            list.map((r) => (r.id === id ? { ...r, status: 'confirmed' } : r))
        )
    }

    const reject = (id: string) => {
        setReservations((list) => list.filter((r) => r.id !== id))
    }

    return (
        <View style={[s.safe, { paddingTop: insets.top }]}>
            <View style={s.header}>
                <Text style={s.title}>예약 관리</Text>
                {newCount > 0 && (
                    <View style={s.newBadge}>
                        <View style={s.newDot} />
                        <Text style={s.newText}>신규 {newCount}</Text>
                    </View>
                )}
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
                {visible.map((r) => (
                    <StoreOrderCard
                        key={r.id}
                        reservation={r}
                        onAccept={() => accept(r.id)}
                        onReject={() => reject(r.id)}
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
    newBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: '#EAF3E1',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    newDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#4F9E2F',
    },
    newText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#4F9E2F',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 9,
        paddingHorizontal: 22,
        paddingTop: 16,
        paddingBottom: 4,
    },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 10,
    },
    chipOn: {
        backgroundColor: C.green,
    },
    chipOff: {
        backgroundColor: C.field,
    },
    chipText: {
        fontSize: 13,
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
