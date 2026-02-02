import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText } from '@/components/ui/button';
import { getUser, updateUser, saveUser } from '@/services/api';
import { Alert, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
    const [user, setUser] = useState<any>(null);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        const userData = await getUser();
        if (userData) {
            setUser(userData);
            setFullName(userData.fullName || '');
            setEmail(userData.email || '');
        }
    };

    const handleUpdate = async () => {
        if (!user) return;
        setLoading(true);
        try {
            const updated = await updateUser(user._id, { fullName, email, password });
            await saveUser(updated.data);
            setUser(updated.data);
            Alert.alert('Success', 'Profile updated successfully');
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to update');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box className="flex-1 bg-background-0 p-6">
            <VStack space="xl" className="w-full max-w-[400px] self-center">
                <Heading size="xl">My Profile</Heading>

                <Box className="items-center mb-4">
                    <TouchableOpacity onPress={() => Alert.alert('Tip', 'In a real app, this would open image picker')}>
                        <Box className="h-24 w-24 rounded-full bg-background-200 justify-center items-center overflow-hidden">
                            {user?.profilePicture ? (
                                <Image source={{ uri: user.profilePicture }} className="h-full w-full" />
                            ) : (
                                <Text>No Photo</Text>
                            )}
                        </Box>
                    </TouchableOpacity>
                    <Text className="mt-2 text-primary-500">Change Photo</Text>
                </Box>

                <VStack space="md">
                    <Text size="sm" className="font-bold">Username: {user?.username}</Text>
                    <Input>
                        <InputField
                            placeholder="Full Name"
                            value={fullName}
                            onChangeText={setFullName}
                        />
                    </Input>
                    <Input>
                        <InputField
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                        />
                    </Input>
                    <Input>
                        <InputField
                            placeholder="New Password (leave blank to keep current)"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </Input>
                </VStack>

                <Button
                    onPress={handleUpdate}
                    isDisabled={loading}
                    className="bg-primary-500"
                >
                    <ButtonText>{loading ? 'Saving...' : 'Save Changes'}</ButtonText>
                </Button>

                <Button
                    variant="outline"
                    onPress={() => router.back()}
                >
                    <ButtonText>Back</ButtonText>
                </Button>
            </VStack>
        </Box>
    );
}
