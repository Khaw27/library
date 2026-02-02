import React from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Button, ButtonText } from '@/components/ui/button';
import { logout } from '@/services/api';
import { useRouter } from 'expo-router';

export default function AdminDashboard() {
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace('/auth/login');
    };

    return (
        <Box className="flex-1 bg-background-0 p-6 justify-center">
            <VStack space="xl" className="w-full max-w-[400px] self-center">
                <HStack className="justify-between items-center">
                    <Heading size="2xl">Admin Panel</Heading>
                    <Button size="sm" variant="outline" action="negative" onPress={handleLogout}>
                        <ButtonText>Logout</ButtonText>
                    </Button>
                </HStack>

                <VStack space="md">
                    <Button action="primary" onPress={() => router.push('/manage-books')}>
                        <ButtonText>Manage All Books</ButtonText>
                    </Button>
                    <Button action="secondary" onPress={() => router.push('/borrowed-list')}>
                        <ButtonText>Records (Borrow/Return)</ButtonText>
                    </Button>
                    <Button action="negative" onPress={() => router.push('/overdue')}>
                        <ButtonText>Overdue & Fines</ButtonText>
                    </Button>
                    <Button variant="outline" onPress={() => router.push('/users')}>
                        <ButtonText>User Management</ButtonText>
                    </Button>
                </VStack>
            </VStack>
        </Box>
    );
}
