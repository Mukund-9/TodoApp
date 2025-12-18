import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const TodoInput = () => {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);
    const [newTodo, setnewTodo] = useState("");
    const addTodo = useMutation(api.todos.addTodo);
    const [isAdding, setIsAdding] = useState(false);

    const handleAddTodo = async () => {
        if (!newTodo.trim() || isAdding) return;

        try {
            setIsAdding(true);
            await addTodo({ text: newTodo.trim() });
            setnewTodo("");
        } catch (error) {
            console.log("Error adding a todo", error);
            Alert.alert("Error", "Failed to add todo");
        } finally {
            setIsAdding(false);
        }
    };

    return (
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                    value={newTodo}
                    style={homeStyles.input}
                    placeholder='What needs to be done'
                    onChangeText={setnewTodo}
                    onSubmitEditing={handleAddTodo}
                    placeholderTextColor={colors.textMuted} />
                <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.0} disabled={!newTodo.trim()||isAdding}>
                    <LinearGradient
                        colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                        style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}>
                        <Ionicons name='add' size={24} color='#ffffff' />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default TodoInput