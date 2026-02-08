import { View, Text } from 'react-native';

interface StatCardProps {
    label: string;
    count: number;
    color: string;
}

export default function StatCard({ label, count, color }: StatCardProps) {
    return (
        <View className="flex-1 p-4 bg-[#1A1C23] rounded-lg mx-1 my-1">
            <Text className={`text-3xl font-bold ${color}`}>{count}</Text>
            <Text className="mt-1 text-sm text-gray-400">{label}</Text>
        </View>
    );
}
