import React, { useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { useRouter } from 'expo-router';
import { login, saveUser } from '@/services/api';
import { Alert } from 'react-native';

export default function LoginScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async () => {
        if (!username || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            const response = await login({ username, password });
            await saveUser(response.data.user);

            if (response.data.user.role === 'admin') {
                router.replace('/dashboard');
            } else {
                router.replace('/books');
            }
        } catch (error: any) {
            Alert.alert('Login Failed', error.response?.data?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="flex-1 bg-background-0 justify-center p-6">
            <VStack space="xl" className="w-full max-w-[400px] self-center">
                <VStack space="xs">
                    <Heading size="3xl">Login</Heading>
                    <Text size="md" className="text-typography-500">
                        Welcome back to the Book Borrowing System
                    </Text>
                </VStack>

                <VStack space="md">
                    <Input>
                        <InputField
                            placeholder="Username"
                            value={username}
                            onChangeText={setUsername}
                        />
                    </Input>
                    <Input>
                        <InputField
                            placeholder="Password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </Input>
                </VStack>

                <Button
                    onPress={handleLogin}
                    isDisabled={loading}
                    className="bg-primary-500"
                >
                    <ButtonText>{loading ? 'Logging in...' : 'Login'}</ButtonText>
                </Button>

                <Button
                    variant="outline"
                    action="secondary"
                    onPress={() => router.push('/auth/register')}
                >
                    <ButtonText>Don't have an account? Register</ButtonText>
                </Button>
            </VStack>
        </Box>
    );
}
