import { Palette } from '@/constants/theme'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'

type Props = {
    label: string
    onPress: () => void
    C: Palette
    color?: string
    textColor?: string
}

export default function Button({ label, onPress, C }: Props) {
    return (
        <TouchableOpacity style={styles(C).button} onPress={onPress}>
            <Text style={styles(C).buttonText}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = (C: Palette) => StyleSheet.create({
    button: {
        backgroundColor: C.green,
        padding: 16,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 14,

        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,

        elevation: 8,
    },
    buttonText: {
        color: C.button,
        fontSize: 16,
        fontWeight: 'bold',
    },
})