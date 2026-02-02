import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { getUsers, deleteUser } from '@/services/api';
import { FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function UsersScreen() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: string, username: string) => {
        Alert.alert(
            'Confirm Delete',
            `Are you sure you want to delete user "${username}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteUser(id);
                            Alert.alert('Success', 'User deleted');
                            fetchUsers();
                        } catch (error) {
                            Alert.alert('Error', 'Failed to delete user');
                        }
                    }
                }
            ]
        );
    };

    return (
        <Box className="flex-1 bg-background-0 p-4">
            <Heading size="xl" className="mb-6">User Management</Heading>

            <FlatList
                data={users}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <Box className="p-4 border border-background-200 rounded-lg mb-4">
                        <HStack className="justify-between items-center">
                            <VStack space="xs">
                                <Heading size="sm">{item.fullName || item.username}</Heading>
                                <Text size="xs">Username: {item.username}</Text>
                                <Text size="xs">Email: {item.email || 'N/A'}</Text>
                            </VStack>
                            <Button size="xs" variant="outline" action="negative" onPress={() => handleDelete(item._id, item.username)}>
                                <ButtonText>Delete</ButtonText>
                            </Button>
                        </HStack>
                    </Box>
                )}
                refreshing={loading}
                onRefresh={fetchUsers}
                ListEmptyComponent={<Text className="text-center mt-10">No users found.</Text>}
            />

            <Button variant="outline" className="mt-4" onPress={() => router.back()}>
                <ButtonText>Back</ButtonText>
            </Button>
        </Box>
    );
}
