import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getOverdueBooks } from '@/services/api';
import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';

export default function OverdueScreen() {
    const [overdue, setOverdue] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchOverdue();
    }, []);

    const fetchOverdue = async () => {
        try {
            const res = await getOverdueBooks();
            setOverdue(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <Heading size="xl" className="mb-6 text-error-600">Overdue & Fines</Heading>

            <FlatList
                data={overdue}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-error-100 bg-error-50 rounded-lg mb-4">
                        <VStack space="xs">
                            <Heading size="md">{item.book_id?.title}</Heading>
                            <Text className="font-bold">Member: {item.user_id?.fullName || item.user_id?.username}</Text>
                            <Text>Due Date: {new Date(item.due_date).toLocaleDateString()}</Text>
                            <Box className="mt-2 p-2 bg-error-600 rounded self-start">
                                <Text className="text-white font-bold text-lg">Fine: {item.current_fine} Baht</Text>
                            </Box>
                        </VStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchOverdue}
                ListEmptyComponent={
                    <Box className="items-center mt-10">
                        <Text>No overdue books at the moment.</Text>
                    </Box>
                }
            />

            <Button
                variant="outline"
                className="mt-4"
                onPress={() => router.back()}
            >
                <ButtonText>Back</ButtonText>
            </Button>
        </Box>
    );
}
