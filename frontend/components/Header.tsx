import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Settings } from 'lucide-react-native';

export default function Header() {
    return (
        <SafeAreaView edges={['top']} className="bg-[#1A1C23]">
            <View className="flex-row items-center justify-between px-4 py-3">
                <View className="flex-row items-center">
                    <Text className="text-xl font-bold text-white">Lx</Text>
                    <Text className="ml-1 text-lg text-gray-400">LaTeX Lab</Text>
                </View>
                <Settings size={24} color="#9CA3AF" />
            </View>
        </SafeAreaView>
    );
}
