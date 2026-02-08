import { View, Text, TouchableOpacity } from 'react-native';
import { Building2, Trash2 } from 'lucide-react-native';
import { Swipeable } from 'react-native-gesture-handler';

interface Application {
    id: string;
    company: string;
    role: string;
    status: 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected';
    date: string;
}

interface ApplicationCardProps {
    application: Application;
    onDelete: (id: string) => void;
}

const STATUS_COLORS = {
    wishlist: 'bg-gray-500',
    applied: 'bg-blue-500',
    interview: 'bg-yellow-500',
    offer: 'bg-green-500',
    rejected: 'bg-red-500',
};

export default function ApplicationCard({ application, onDelete }: ApplicationCardProps) {
    const renderRightActions = () => (
        <TouchableOpacity
            onPress={() => onDelete(application.id)}
            className="justify-center items-center bg-red-600 px-6 rounded-r-lg"
        >
            <Trash2 size={24} color="white" />
        </TouchableOpacity>
    );

    return (
        <Swipeable renderRightActions={renderRightActions}>
            <View className="bg-[#1A1C23] p-4 mb-2 rounded-lg flex-row items-center">
                <View className="w-12 h-12 bg-[#2A2C33] rounded-lg items-center justify-center mr-3">
                    <Building2 size={24} color="#9CA3AF" />
                </View>
                <View className="flex-1">
                    <Text className="text-lg font-bold text-white">{application.company}</Text>
                    <Text className="text-sm text-gray-400">{application.role}</Text>
                </View>
                <View className="items-end">
                    <View className={`px-3 py-1 rounded-full ${STATUS_COLORS[application.status]}`}>
                        <Text className="text-xs font-semibold text-white capitalize">
                            {application.status}
                        </Text>
                    </View>
                    <Text className="mt-1 text-xs text-gray-500">{application.date}</Text>
                </View>
            </View>
        </Swipeable>
    );
}
