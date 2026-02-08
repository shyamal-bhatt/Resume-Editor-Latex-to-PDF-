import { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Plus } from 'lucide-react-native';
import StatCard from '../../components/StatCard';
import ApplicationCard from '../../components/ApplicationCard';

type ApplicationStatus = 'wishlist' | 'applied' | 'interview' | 'offer';

interface Application {
    id: string;
    company: string;
    role: string;
    status: ApplicationStatus;
    date: string;
}

export default function ApplicationsScreen() {
    const [applications, setApplications] = useState<Application[]>([
        { id: '1', company: 'Google', role: 'Software Engineer', status: 'interview' as const, date: '2024-02-05' },
        { id: '2', company: 'Meta', role: 'Frontend Developer', status: 'applied' as const, date: '2024-02-01' },
        { id: '3', company: 'Amazon', role: 'Full Stack Engineer', status: 'wishlist' as const, date: '2024-01-28' },
    ]);

    const handleDelete = (id: string) => {
        setApplications((prev) => prev.filter((app) => app.id !== id));
    };

    const stats = {
        wishlist: applications.filter(a => a.status === 'wishlist').length,
        applied: applications.filter(a => a.status === 'applied').length,
        interview: applications.filter(a => a.status === 'interview').length,
        offer: applications.filter(a => a.status === 'offer').length,
    };

    return (
        <GestureHandlerRootView className="flex-1 bg-[#0F1117]">
            <ScrollView className="flex-1">
                {/* Stats Grid */}
                <View className="p-3">
                    <View className="flex-row">
                        <StatCard label="Wishlist" count={stats.wishlist} color="text-gray-400" />
                        <StatCard label="Applied" count={stats.applied} color="text-blue-400" />
                    </View>
                    <View className="flex-row">
                        <StatCard label="Interview" count={stats.interview} color="text-yellow-400" />
                        <StatCard label="Offer" count={stats.offer} color="text-green-400" />
                    </View>
                </View>

                {/* Applications List */}
                <View className="px-3 pb-20">
                    <Text className="py-3 text-sm font-semibold text-gray-400 uppercase">
                        Your Applications
                    </Text>
                    {applications.map((app) => (
                        <ApplicationCard
                            key={app.id}
                            application={app}
                            onDelete={handleDelete}
                        />
                    ))}
                </View>
            </ScrollView>

            {/* Add Application FAB */}
            <TouchableOpacity
                onPress={() => console.log('Add application')}
                className="absolute bottom-6 right-6 w-14 h-14 bg-blue-600 rounded-full items-center justify-center shadow-lg active:bg-blue-700"
            >
                <Plus size={28} color="white" />
            </TouchableOpacity>
        </GestureHandlerRootView>
    );
}
