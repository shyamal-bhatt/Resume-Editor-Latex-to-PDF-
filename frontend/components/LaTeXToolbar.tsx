import { View, Text, TouchableOpacity } from 'react-native';

const LATEX_SYMBOLS = [
    { label: '\\frac{}{}', display: '÷' },
    { label: '\\sqrt{}', display: '√' },
    { label: '\\sum', display: '∑' },
    { label: '\\int', display: '∫' },
    { label: '\\alpha', display: 'α' },
    { label: '\\beta', display: 'β' },
];

export default function LaTeXToolbar({ onSelect }: { onSelect: (symbol: string) => void }) {
    return (
        <View className="flex-row bg-[#1A1C23] px-2 py-3 border-b border-gray-700">
            {LATEX_SYMBOLS.map((symbol, index) => (
                <TouchableOpacity
                    key={index}
                    onPress={() => onSelect(symbol.label)}
                    className="px-3 py-2 mx-1 bg-[#2A2C33] rounded-lg active:bg-[#3A3C43]"
                >
                    <Text className="text-white text-base font-semibold">{symbol.display}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}
