import { Tabs } from 'expo-router';
import { FileText, Briefcase } from 'lucide-react-native';
import Header from '../../components/Header';

export default function TabsLayout() {
    return (
        <>
            <Header />
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarActiveTintColor: '#3B82F6',
                    tabBarInactiveTintColor: '#6B7280',
                    tabBarStyle: {
                        backgroundColor: '#1A1C23',
                        borderTopColor: '#374151',
                        borderTopWidth: 1,
                    },
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '600',
                    },
                }}
            >
                <Tabs.Screen
                    name="editor"
                    options={{
                        title: 'Editor',
                        tabBarIcon: ({ color, size }) => (
                            <FileText size={size} color={color} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="applications"
                    options={{
                        title: 'Applications',
                        tabBarIcon: ({ color, size }) => (
                            <Briefcase size={size} color={color} />
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}
