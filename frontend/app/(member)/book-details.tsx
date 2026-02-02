import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getBookDetails, borrowBook, getUser } from '@/services/api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, Image } from 'react-native';

export default function BookDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [book, setBook] = useState<any>(null);
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const [bookRes, userData] = await Promise.all([
                getBookDetails(id as string),
                getUser()
            ]);
            setBook(bookRes.data);
            setUser(userData);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load book details');
        } finally {
            setLoading(false);
        }
    };

    const handleBorrow = async () => {
        if (!user || !book) return;
        try {
            await borrowBook({ user_id: user._id, book_id: book._id });
            Alert.alert('Success', 'Book borrowed successfully');
            fetchData(); // Refresh details
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to borrow');
        }
    };

    if (loading) return <Box className="flex-1 justify-center items-center"><Text>Loading...</Text></Box>;
    if (!book) return <Box className="flex-1 justify-center items-center"><Text>Book not found</Text></Box>;

    return (
        <ScrollView className="flex-1 bg-background-0">
            <Box className="p-6">
                <Box className="h-64 w-full bg-background-100 rounded-lg mb-6 overflow-hidden items-center justify-center">
                    {book.imageUrl ? (
                        <Image source={{ uri: book.imageUrl }} className="h-full w-full" resizeMode="contain" />
                    ) : (
                        <Text>No Image Available</Text>
                    )}
                </Box>

                <VStack space="md">
                    <Heading size="2xl">{book.title}</Heading>
                    <Text size="lg" className="font-bold">Author: {book.author}</Text>
                    <Box className="bg-background-50 p-2 rounded self-start">
                        <Text size="sm">Category: {book.category}</Text>
                    </Box>
                    <Text className="text-typography-600 leading-relaxed">
                        {book.description || 'No description provided for this book.'}
                    </Text>

                    <Box className="border-t border-background-100 pt-4 mt-4">
                        <Text className="text-xl font-bold">Stock: {book.quantity}</Text>
                        <Text className={book.quantity > 0 ? 'text-success-600' : 'text-error-600'}>
                            {book.quantity > 0 ? 'Available for borrowing' : 'Out of stock'}
                        </Text>
                    </Box>

                    <Button
                        className="mt-6 h-12"
                        isDisabled={book.quantity === 0}
                        onPress={handleBorrow}
                    >
                        <ButtonText>Borrow This Book</ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={() => router.back()}
                    >
                        <ButtonText>Back to Explorer</ButtonText>
                    </Button>
                </VStack>
            </Box>
        </ScrollView>
    );
}
