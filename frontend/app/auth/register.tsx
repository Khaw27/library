import React, { useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { useRouter } from 'expo-router';
import { register } from '@/services/api';
import { Alert } from 'react-native';

export default function RegisterScreen() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async () => {
        if (!username || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await register({ username, password, role: 'member' });
            Alert.alert('Success', 'Registration successful. Please login.', [
                { text: 'OK', onPress: () => router.push('/auth/login') }
            ]);
        } catch (error: any) {
            Alert.alert('Registration Failed', error.response?.data?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="flex-1 bg-background-0 justify-center p-6">
            <VStack space="xl" className="w-full max-w-[400px] self-center">
                <VStack space="xs">
                    <Heading size="3xl">Register</Heading>
                    <Text size="md" className="text-typography-500">
                        Join the community and start borrowing books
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
                    onPress={handleRegister}
                    isDisabled={loading}
                    className="bg-primary-500"
                >
                    <ButtonText>{loading ? 'Registering...' : 'Register'}</ButtonText>
                </Button>

                <Button
                    variant="outline"
                    action="secondary"
                    onPress={() => router.push('/auth/login')}
                >
                    <ButtonText>Already have an account? Login</ButtonText>
                </Button>
            </VStack>
        </Box>
    );
}
