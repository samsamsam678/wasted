import { Colors } from '@/constants/theme'
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native'

export type ReservationStatus = 'waiting' | 'confirmed' | 'done'

export type Reservation = {
    id: string
    customer: string
    pickupTime: string
    product: string
    qty: number
    price: number
    status: ReservationStatus
}

type Props = {
    reservation: Reservation
    onAccept?: () => void
    onReject?: () => void
}

const won = (n: number) => n.toLocaleString('ko-KR')

const STATUS_LABEL: Record<ReservationStatus, string> = {
    waiting: '대기',
    confirmed: '확정',
    done: '완료',
}

const STATUS_COLOR = {
    light: {
        waiting: { bg: '#FEF0E6', fg: '#ED7C3A' },
        confirmed: { bg: '#EAF3E1', fg: '#4F9E2F' },
        done: { bg: '#F1F1EC', fg: '#8a997a' },
    },
    dark: {
        waiting: { bg: '#3A2010', fg: '#F2935A' },
        confirmed: { bg: '#22301A', fg: '#8FCB6A' },
        done: { bg: '#1E241A', fg: '#6E7B61' },
    },
}

export default function StoreOrderCard({ reservation, onAccept, onReject }: Props) {
    const scheme = useColorScheme()
    const C = Colors[scheme === 'dark' ? 'dark' : 'light']
    const palette = STATUS_COLOR[scheme === 'dark' ? 'dark' : 'light']
    const s = styles()

    const { status } = reservation
    const badge = palette[status]

    return (
        <View style={[s.card, { borderColor: C.border }]}>
            <View style={s.top}>
                <View style={[s.avatar, { backgroundColor: C.field }]}>
                    <Text style={[s.avatarText, { color: C.placeholder }]}>
                        {reservation.customer[0]}
                    </Text>
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={[s.customerName, { color: C.text }]}>{reservation.customer}</Text>
                    <Text style={[s.pickupTime, { color: C.placeholder }]}>픽업 오늘 {reservation.pickupTime}</Text>
                </View>
                <View style={[s.badge, { backgroundColor: badge.bg }]}>
                    <Text style={[s.badgeText, { color: badge.fg }]}>{STATUS_LABEL[status]}</Text>
                </View>
            </View>

            <View style={[s.divider, { backgroundColor: C.border }]} />

            <View style={s.orderRow}>
                <Text style={[s.productName, { color: C.text }]}>{reservation.product}</Text>
                <Text style={[s.orderMeta, { color: C.text }]}>
                    {reservation.qty}개 · {won(reservation.price)}원
                </Text>
            </View>

            {status === 'waiting' && (
                <View style={s.actions}>
                    <TouchableOpacity
                        style={[s.rejectBtn, { borderColor: C.border }]}
                        activeOpacity={0.7}
                        onPress={onReject}
                    >
                        <Text style={[s.rejectText, { color: C.placeholder }]}>거절</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[s.acceptBtn, { backgroundColor: C.green }]}
                        activeOpacity={0.85}
                        onPress={onAccept}
                    >
                        <Text style={s.acceptText}>수락</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    )
}

const styles = () => StyleSheet.create({
    card: {
        borderWidth: 1.5,
        borderRadius: 18,
        padding: 16,
        gap: 12,
    },
    top: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 16,
        fontWeight: '700',
    },
    customerName: {
        fontSize: 15,
        fontWeight: '700',
    },
    pickupTime: {
        fontSize: 12,
        fontWeight: '500',
        marginTop: 2,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '700',
    },
    divider: {
        height: 1,
    },
    orderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
    },
    orderMeta: {
        fontSize: 14,
        fontWeight: '700',
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
    },
    rejectBtn: {
        flex: 1,
        borderWidth: 1.5,
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: 'center',
    },
    rejectText: {
        fontSize: 14,
        fontWeight: '700',
    },
    acceptBtn: {
        flex: 2,
        borderRadius: 12,
        paddingVertical: 13,
        alignItems: 'center',
    },
    acceptText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
})
