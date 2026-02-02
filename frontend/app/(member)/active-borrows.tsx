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

export default function ActiveBorrowsScreen() {
    const [activeBorrows, setActiveBorrows] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchActiveBorrows();
    }, []);

    const fetchActiveBorrows = async () => {
        try {
            const user = await getUser();
            if (user) {
                const res = await getHistory(user._id);
                // Filter only 'borrowed' status
                const active = res.data.filter((item: any) => item.status === 'borrowed');
                setActiveBorrows(active);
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
            fetchActiveBorrows();
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to return');
        }
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <Heading size="xl" className="mb-6">My Borrowed Books</Heading>

            <FlatList
                data={activeBorrows}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-primary-100 bg-primary-0/5 rounded-lg mb-4">
                        <VStack space="xs">
                            <Heading size="md">{item.book_id?.title}</Heading>
                            <Text>Author: {item.book_id?.author}</Text>
                            <Box className="bg-warning-50 p-2 rounded self-start mt-2 border border-warning-200">
                                <Text className="text-warning-800 font-bold">
                                    Due Date: {new Date(item.due_date).toLocaleDateString()}
                                </Text>
                            </Box>
                            <Button
                                size="sm"
                                action="primary"
                                className="mt-4"
                                onPress={() => handleReturn(item._id)}
                            >
                                <ButtonText>Return Book Now</ButtonText>
                            </Button>
                        </VStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchActiveBorrows}
                ListEmptyComponent={
                    <Box className="items-center mt-10">
                        <Text>You don't have any borrowed books at the moment.</Text>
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
