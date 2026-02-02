import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { getBooks, getUser, logout } from '@/services/api';
import { FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function BooksScreen() {
    const [books, setBooks] = useState<any[]>([]);
    const [filteredBooks, setFilteredBooks] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [booksRes, userData] = await Promise.all([getBooks(), getUser()]);
            setBooks(booksRes.data);
            setFilteredBooks(booksRes.data);
            setUser(userData);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (text: string) => {
        setSearchTerm(text);
        if (!text) {
            setFilteredBooks(books);
        } else {
            const filtered = books.filter(book =>
                book.title.toLowerCase().includes(text.toLowerCase()) ||
                book.author.toLowerCase().includes(text.toLowerCase())
            );
            setFilteredBooks(filtered);
        }
    };

    const handleLogout = async () => {
        await logout();
        router.replace('/auth/login');
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <HStack className="justify-between items-center mb-4">
                <VStack>
                    <Heading size="xl">Library Books</Heading>
                    <Text size="sm">Welcome, {user?.fullName || user?.username}</Text>
                </VStack>
                <HStack space="sm">
                    <Button size="xs" variant="outline" onPress={() => router.push('/profile')}>
                        <ButtonText>Profile</ButtonText>
                    </Button>
                    <Button size="xs" variant="outline" action="negative" onPress={handleLogout}>
                        <ButtonText>Logout</ButtonText>
                    </Button>
                </HStack>
            </HStack>

            <Input className="mb-6">
                <InputField
                    placeholder="Search by title or author..."
                    value={searchTerm}
                    onChangeText={handleSearch}
                />
            </Input>

            <FlatList
                data={filteredBooks}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => router.push({ pathname: '/book/[id]', params: { id: item._id } })}>
                        <Box className="p-4 border border-background-200 rounded-lg mb-4 bg-background-50">
                            <VStack space="xs">
                                <Heading size="md">{item.title}</Heading>
                                <Text>Author: {item.author}</Text>
                                <HStack className="justify-between items-center mt-2">
                                    <Text className={item.quantity > 0 ? 'text-success-600' : 'text-error-600'}>
                                        {item.quantity > 0 ? `In Stock: ${item.quantity}` : 'Out of Stock'}
                                    </Text>
                                    <Text className="text-primary-500 font-bold">Details &gt;</Text>
                                </HStack>
                            </VStack>
                        </Box>
                    </TouchableOpacity>
                )}
                refreshing={loading}
                onRefresh={fetchData}
                ListHeaderComponent={
                    <HStack space="md" className="mb-4">
                        <Button variant="solid" className="flex-1" onPress={() => router.push('/active-borrows')}>
                            <ButtonText>My Borrowed Books</ButtonText>
                        </Button>
                        <Button variant="outline" className="flex-1" onPress={() => router.push('/history')}>
                            <ButtonText>Borrow History</ButtonText>
                        </Button>
                    </HStack>
                }
            />
        </Box>
    );
}
