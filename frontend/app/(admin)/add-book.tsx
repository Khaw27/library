import React, { useEffect, useState } from 'react';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { Heading } from '@/components/ui/heading';
import { Input, InputField } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button, ButtonText } from '@/components/ui/button';
import { addBook, getBookDetails, updateBook } from '@/services/api';
import { Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function AddBookScreen() {
    const { id } = useLocalSearchParams();
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [quantity, setQuantity] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const isEdit = !!id;

    useEffect(() => {
        if (isEdit) {
            fetchBook();
        }
    }, [id]);

    const fetchBook = async () => {
        try {
            const res = await getBookDetails(id as string);
            const b = res.data;
            setTitle(b.title);
            setAuthor(b.author);
            setQuantity(b.quantity.toString());
            setDescription(b.description || '');
            setCategory(b.category || '');
            setImageUrl(b.imageUrl || '');
        } catch (error) {
            Alert.alert('Error', 'Failed to load book for editing');
        }
    };

    const handleSubmit = async () => {
        if (!title || !author || !quantity) {
            Alert.alert('Error', 'Please fill in basic fields');
            return;
        }

        setLoading(true);
        try {
            const data = {
                title,
                author,
                quantity: parseInt(quantity),
                description,
                category,
                imageUrl
            };

            if (isEdit) {
                await updateBook(id as string, data);
                Alert.alert('Success', 'Book updated successfully');
            } else {
                await addBook(data);
                Alert.alert('Success', 'Book added successfully');
            }
            router.back();
        } catch (error: any) {
            Alert.alert('Error', error.response?.data?.error || 'Failed to save book');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView className="flex-1 bg-background-0">
            <Box className="p-6">
                <VStack space="xl" className="w-full max-w-[500px] self-center">
                    <Heading size="xl">{isEdit ? 'Edit Book' : 'Add New Book'}</Heading>

                    <VStack space="md">
                        <VStack space="xs">
                            <Heading size="xs">Title *</Heading>
                            <Input>
                                <InputField value={title} onChangeText={setTitle} />
                            </Input>
                        </VStack>

                        <VStack space="xs">
                            <Heading size="xs">Author *</Heading>
                            <Input>
                                <InputField value={author} onChangeText={setAuthor} />
                            </Input>
                        </VStack>

                        <VStack space="xs">
                            <Heading size="xs">Quantity *</Heading>
                            <Input>
                                <InputField value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
                            </Input>
                        </VStack>

                        <VStack space="xs">
                            <Heading size="xs">Category</Heading>
                            <Input>
                                <InputField value={category} onChangeText={setCategory} placeholder="e.g. Science, Fiction" />
                            </Input>
                        </VStack>

                        <VStack space="xs">
                            <Heading size="xs">Image URL</Heading>
                            <Input>
                                <InputField value={imageUrl} onChangeText={setImageUrl} placeholder="Direct link to image" />
                            </Input>
                        </VStack>

                        <VStack space="xs">
                            <Heading size="xs">Description</Heading>
                            <Input className="h-24">
                                <InputField
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                    textAlignVertical="top"
                                    className="h-full"
                                />
                            </Input>
                        </VStack>
                    </VStack>

                    <Button
                        onPress={handleSubmit}
                        isDisabled={loading}
                        className="bg-primary-500 h-12"
                    >
                        <ButtonText>{loading ? 'Saving...' : (isEdit ? 'Update Book' : 'Add Book')}</ButtonText>
                    </Button>

                    <Button
                        variant="outline"
                        onPress={() => router.back()}
                    >
                        <ButtonText>Cancel</ButtonText>
                    </Button>
                </VStack>
            </Box>
        </ScrollView>
    );
}
