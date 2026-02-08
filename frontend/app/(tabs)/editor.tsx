import { useState } from 'react';
import { View, TextInput, ScrollView, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { FileDown, Eye, Edit3 } from 'lucide-react-native';
import MathView from '@caporeista/reactnative-math-latex';

type ViewMode = 'edit' | 'preview';

export default function EditorScreen() {
    const [latexCode, setLatexCode] = useState('\\documentclass{article}\n\\begin{document}\n\nPaste your resume LaTeX code here...\n\n\\end{document}');
    const [viewMode, setViewMode] = useState<ViewMode>('edit');

    const handleExportPDF = () => {
        // TODO: Integrate with FastAPI/Tectonic backend
        console.log('Exporting PDF...');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-[#0F1117]"
        >
            {/* View Mode Toggle */}
            <View className="flex-row border-b border-gray-700">
                <TouchableOpacity
                    onPress={() => setViewMode('edit')}
                    className={`flex-1 flex-row items-center justify-center py-4 ${viewMode === 'edit' ? 'bg-[#1A1C23] border-b-2 border-blue-500' : 'bg-[#0F1117]'
                        }`}
                >
                    <Edit3 size={18} color={viewMode === 'edit' ? '#3B82F6' : '#6B7280'} />
                    <Text className={`ml-2 font-semibold ${viewMode === 'edit' ? 'text-blue-500' : 'text-gray-400'
                        }`}>
                        Edit
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setViewMode('preview')}
                    className={`flex-1 flex-row items-center justify-center py-4 ${viewMode === 'preview' ? 'bg-[#1A1C23] border-b-2 border-blue-500' : 'bg-[#0F1117]'
                        }`}
                >
                    <Eye size={18} color={viewMode === 'preview' ? '#3B82F6' : '#6B7280'} />
                    <Text className={`ml-2 font-semibold ${viewMode === 'preview' ? 'text-blue-500' : 'text-gray-400'
                        }`}>
                        Preview
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Edit View */}
            {viewMode === 'edit' && (
                <View className="flex-1">
                    <TextInput
                        value={latexCode}
                        onChangeText={setLatexCode}
                        multiline
                        className="flex-1 px-4 py-4 text-white bg-[#1A1C23] font-mono text-sm"
                        placeholder="Paste your resume LaTeX code here..."
                        placeholderTextColor="#6B7280"
                        autoCapitalize="none"
                        autoCorrect={false}
                        textAlignVertical="top"
                    />
                </View>
            )}

            {/* Preview View */}
            {viewMode === 'preview' && (
                <View className="flex-1 bg-[#1A1C23]">
                    <ScrollView className="flex-1 px-4 py-4">
                        <View className="bg-white rounded-lg p-6 shadow-lg">
                            <MathView>
                                {latexCode}
                            </MathView>
                        </View>
                    </ScrollView>
                </View>
            )}

            {/* Export PDF FAB */}
            <TouchableOpacity
                onPress={handleExportPDF}
                className="absolute bottom-6 right-6 flex-row items-center px-6 py-4 bg-blue-600 rounded-full shadow-lg active:bg-blue-700"
            >
                <FileDown size={20} color="white" />
                <Text className="ml-2 text-base font-bold text-white">Export PDF</Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
}
