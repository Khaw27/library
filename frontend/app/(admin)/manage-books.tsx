import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getBooks, deleteBook } from '@/services/api';
import { FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function AdminBooksScreen() {
    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const res = await getBooks();
            setBooks(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: string, title: string) => {
        Alert.alert(
            'Confirm Delete',
            `Are you sure you want to delete "${title}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteBook(id);
                            Alert.alert('Success', 'Book deleted');
                            fetchBooks();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete book');
                        }
                    }
                }
            ]
        );
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <HStack className="justify-between items-center mb-6">
                <Heading size="xl">Manage Books</Heading>
                <Button size="sm" onPress={() => router.push('/add-book')}>
                    <ButtonText>Add New</ButtonText>
                </Button>
            </HStack>

            <FlatList
                data={books}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-background-200 rounded-lg mb-4">
                        <VStack space="xs">
                            <Heading size="md">{item.title}</Heading>
                            <Text>Author: {item.author}</Text>
                            <Text>Stock: {item.quantity} | Category: {item.category}</Text>
                            <HStack space="md" className="mt-4">
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="flex-1"
                                    onPress={() => router.push({ pathname: '/add-book', params: { id: item._id } })}
                                >
                                    <ButtonText>Edit</ButtonText>
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    action="negative"
                                    className="flex-1"
                                    onPress={() => handleDelete(item._id, item.title)}
                                >
                                    <ButtonText>Delete</ButtonText>
                                </Button>
                            </HStack>
                        </VStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchBooks}
            />

            <Button variant="link" className="mt-4" onPress={() => router.back()}>
                <ButtonText>Back to Dashboard</ButtonText>
            </Button>
        </Box>
    );
}
