import { Palette } from '@/constants/theme'
import { useEffect, useRef } from 'react'
import { Animated, Easing, StyleSheet, Text, View } from 'react-native'

const CHART_HEIGHT = 120

type Props = {
    C: Palette
    label: string
    value: number
    ratio: number
    highlight: boolean
    strong?: boolean
    delay: number
}

export default function ChartBar({ C, label, value, ratio, highlight, strong = false, delay }: Props) {
    const s = styles(C)
    const grow = useRef(new Animated.Value(0)).current

    useEffect(() => {
        Animated.timing(grow, {
            toValue: 1,
            duration: 650,
            delay,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start()
    }, [grow, delay])

    const height = grow.interpolate({
        inputRange: [0, 1],
        outputRange: [0, Math.max(6, CHART_HEIGHT * ratio)],
    })

    return (
        <View style={s.barCol}>
            <Text style={[s.barValue, highlight && s.barValueOn]}>{value}</Text>
            <Animated.View
                style={[
                    s.bar,
                    { height },
                    { backgroundColor: highlight ? C.green : strong ? '#8FCB6A' : '#DCE7CF' },
                ]}
            />
            <Text style={[s.barLabel, highlight && s.barLabelOn]}>{label}</Text>
        </View>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    barCol: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 8,
        height: CHART_HEIGHT + 44,
    },
    barValue: {
        fontSize: 11,
        fontWeight: '700',
        color: C.placeholder,
    },
    barValueOn: {
        color: C.green,
        fontWeight: '800',
    },
    bar: {
        width: '100%',
        borderRadius: 8,
    },
    barLabel: {
        fontSize: 11,
        color: C.placeholder,
        fontWeight: '600',
    },
    barLabelOn: {
        color: C.green,
        fontWeight: '800',
    },
})
