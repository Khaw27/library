import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getHistory, returnBook, getUser } from '@/services/api';
import { FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function HistoryScreen() {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const user = await getUser();
            if (user) {
                const res = await getHistory(user._id);
                // Filter only 'returned' status for "History"
                const completed = res.data.filter((item: any) => item.status === 'returned');
                setHistory(completed);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleReturn = async (transactionId: string) => {
        try {
            await returnBook(transactionId);
            Alert.alert('Success', 'Book returned successfully');
            fetchHistory();
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to return');
        }
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <Heading size="xl" className="mb-6">Borrow History</Heading>

            <FlatList
                data={history}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-background-200 rounded-lg mb-4">
                        <VStack space="xs">
                            <Heading size="md">{item.book_id?.title}</Heading>
                            <Text>Author: {item.book_id?.author}</Text>
                            <Text>Status: {item.status}</Text>
                            <Text>Due Date: {new Date(item.due_date).toLocaleDateString()}</Text>
                            {item.status === 'borrowed' && (
                                <Button
                                    size="sm"
                                    action="secondary"
                                    className="mt-2"
                                    onPress={() => handleReturn(item._id)}
                                >
                                    <ButtonText>Return Book</ButtonText>
                                </Button>
                            )}
                        </VStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchHistory}
            />

            <Button
                variant="outline"
                className="mt-4"
                onPress={() => router.back()}
            >
                <ButtonText>Back to Books</ButtonText>
            </Button>
        </Box>
    );
}
