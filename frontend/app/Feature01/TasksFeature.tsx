import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, StyleSheet, ActivityIndicator } from 'react-native';

interface Task {
    id: number;
    title: string;
    status: string;
}

export default function TasksFeature() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            // For local testing on emulator, you might need to change localhost to your machine's IP
            const response = await fetch('http://localhost:3000/tasks');
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Button title="Refresh" onPress={fetchTasks} disabled={loading} />
            </View>
            {loading ? (
                <ActivityIndicator size="large" />
            ) : (
                <FlatList
                    data={tasks}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.taskItem}>
                            <Text style={styles.taskTitle}>{item.title}</Text>
                            <Text style={styles.taskStatus}>{item.status}</Text>
                        </View>
                    )}
                    onRefresh={fetchTasks}
                    refreshing={loading}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        width: '100%',
    },
    header: {
        marginBottom: 16,
    },
    taskItem: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginBottom: 8,
        borderRadius: 8,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    taskStatus: {
        fontSize: 14,
        color: '#666',
        textTransform: 'capitalize',
    },
});
