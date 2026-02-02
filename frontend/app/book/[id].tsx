import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getBookDetails, borrowBook, getUser } from '@/services/api';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, ScrollView, Image, ActivityIndicator } from 'react-native';
import { HStack } from '@/components/ui/hstack';

export default function BookDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [book, setBook] = useState<any>(null);
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        if (id) {
            fetchData();
        }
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
            fetchData(); // Refresh details to update stock
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to borrow');
        }
    };

    if (loading) {
        return (
            <Box className="flex-1 justify-center items-center bg-background-50">
                <ActivityIndicator size="large" color="#0077e6" />
                <Text className="mt-4 text-typography-500">Loading book details...</Text>
            </Box>
        );
    }

    if (!book) {
        return (
            <Box className="flex-1 justify-center items-center bg-background-50">
                <Text className="text-xl text-typography-500">Book not found</Text>
                <Button variant="link" onPress={() => router.back()} className="mt-4">
                    <ButtonText>Go Back</ButtonText>
                </Button>
            </Box>
        );
    }

    const isAvailable = book.quantity > 0;

    return (
        <ScrollView className="flex-1 bg-background-0">
            <Box className="relative h-72 w-full bg-background-900 justify-center items-center">
                {book.imageUrl ? (
                    <Image
                        source={{ uri: book.imageUrl }}
                        className="h-full w-full opacity-60"
                        resizeMode="cover"
                        blurRadius={10}
                    />
                ) : (
                    <Box className="h-full w-full bg-primary-900 opacity-30" />
                )}

                <Box className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-0 to-transparent pt-20">
                    {/* Gradient overlay or similar effect if possible, otherwise just relying on absolute positioning */}
                </Box>

                <Box className="absolute top-10 left-6 z-10 w-40 h-60 rounded-lg shadow-xl bg-white overflow-hidden elevation-5">
                    {book.imageUrl ? (
                        <Image source={{ uri: book.imageUrl }} className="h-full w-full" resizeMode="cover" />
                    ) : (
                        <Box className="h-full w-full bg-secondary-200 justify-center items-center">
                            <Text className="text-secondary-500 font-bold text-center p-2">{book.title}</Text>
                        </Box>
                    )}
                </Box>
            </Box>

            <Box className="pt-16 px-6 pb-10">
                <VStack space="md">
                    <HStack className="justify-between items-start">
                        <VStack className="flex-1 pr-4">
                            <Heading size="2xl" className="text-typography-900">{book.title}</Heading>
                            <Text size="lg" className="text-typography-600 font-medium">{book.author}</Text>
                        </VStack>
                        <Box className={`px-3 py-1 rounded-full ${isAvailable ? 'bg-success-100' : 'bg-error-100'}`}>
                            <Text className={`font-bold text-xs ${isAvailable ? 'text-success-700' : 'text-error-700'}`}>
                                {isAvailable ? 'Available' : 'Out of Stock'}
                            </Text>
                        </Box>
                    </HStack>

                    <HStack space="sm" className="flex-wrap mt-2">
                        {book.category && (
                            <Box className="bg-background-100 px-3 py-1 rounded-md">
                                <Text size="xs" className="text-typography-500">Category: {book.category}</Text>
                            </Box>
                        )}
                        <Box className="bg-background-100 px-3 py-1 rounded-md">
                            <Text size="xs" className="text-typography-500">Stock: {book.quantity}</Text>
                        </Box>
                    </HStack>

                    <Box className="my-4 h-[1px] bg-background-200 w-full" />

                    <VStack space="sm">
                        <Heading size="md" className="text-typography-800">Description</Heading>
                        <Text className="text-typography-600 leading-7">
                            {book.description || 'No description provided for this book. It might be a mysterious ancient tome.'}
                        </Text>
                    </VStack>

                    <Box className="mt-8">
                        <Button
                            size="xl"
                            isDisabled={!isAvailable}
                            onPress={handleBorrow}
                            className={`rounded-xl shadow-sm ${!isAvailable ? 'opacity-50' : ''}`}
                        >
                            <ButtonText className="font-bold">
                                {isAvailable ? 'Borrow This Book' : 'Currently Unavailable'}
                            </ButtonText>
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            onPress={() => router.back()}
                            className="mt-4 rounded-xl border-background-300"
                        >
                            <ButtonText className="text-typography-500">Back to Library</ButtonText>
                        </Button>
                    </Box>
                </VStack>
            </Box>
        </ScrollView>
    );
}
