import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getAdminBorrowedBooks, deleteTransaction } from '@/services/api';
import { FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function BorrowedListScreen() {
    const [borrowedBooks, setBorrowedBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchBorrowedBooks();
    }, []);

    const fetchBorrowedBooks = async () => {
        try {
            const res = await getAdminBorrowedBooks();
            setBorrowedBooks(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            'Confirm Delete',
            'Are you sure you want to delete this borrowing record?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteTransaction(id);
                            Alert.alert('Success', 'Record deleted');
                            fetchBorrowedBooks();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete record');
                        }
                    }
                }
            ]
        );
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <Heading size="xl" className="mb-6">Manage Borrowing Records</Heading>

            <FlatList
                data={borrowedBooks}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-background-200 rounded-lg mb-4">
                        <VStack space="xs">
                            <Heading size="sm">{item.book_id?.title}</Heading>
                            <Text>Member: {item.user_id?.fullName || item.user_id?.username}</Text>
                            <Text size="sm">Borrowed: {new Date(item.borrow_date).toLocaleDateString()}</Text>
                            <Text size="sm" className="text-warning-600">Due: {new Date(item.due_date).toLocaleDateString()}</Text>

                            <HStack space="md" className="mt-4">
                                <Button size="xs" variant="outline" className="flex-1" onPress={() => Alert.alert('Edit', 'In a real app, this would open an edit modal')}>
                                    <ButtonText>Edit Record</ButtonText>
                                </Button>
                                <Button
                                    size="xs"
                                    variant="outline"
                                    action="negative"
                                    className="flex-1"
                                    onPress={() => handleDelete(item._id)}
                                >
                                    <ButtonText>Delete Record</ButtonText>
                                </Button>
                            </HStack>
                        </VStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchBorrowedBooks}
                ListEmptyComponent={<Text className="text-center mt-10">No active borrowing records.</Text>}
            />

            <Button variant="outline" className="mt-4" onPress={() => router.back()}>
                <ButtonText>Back</ButtonText>
            </Button>
        </Box>
    );
}
