import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../services/supabase';
import { chatService } from '../services/chat';

export function useChat(userId, isAdmin) {
    const [contacts, setContacts] = useState([]);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [connected, setConnected] = useState(false);
    const [error, setError] = useState('');

    const mergeMessage = useCallback(message => {
        setMessages(previous => {
            if (previous.some(item => item.id === message.id)) {
                return previous;
            }

            return [...previous, message].sort((a, b) =>
                new Date(a.created_at) - new Date(b.created_at) ||
                a.id - b.id
            );
        });
    }, []);

    useEffect(() => {
        if (!userId) return;

        let active = true;

        setContacts([]);
        setMessages([]);
        setLoading(true);
        setConnected(false);
        setError('');

        async function load() {
            try {
                const [contactResult, messageResult] =
                    await Promise.all([
                        chatService.contacts(isAdmin, userId),
                        chatService.messages()
                    ]);

                if (!active) return;

                if (contactResult.error) throw contactResult.error;
                if (messageResult.error) throw messageResult.error;

                setContacts(contactResult.data ?? []);

                (messageResult.data ?? []).forEach(mergeMessage);
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        const channel = chatService.subscribe(
            userId,
            message => {
                if (active) mergeMessage(message);
            },
            status => {
                if (!active) return;

                setConnected(status === 'SUBSCRIBED');

                if (status === 'SUBSCRIBED') load();
            }
        );

        load();

        return () => {
            active = false;
            supabase.removeChannel(channel);
        };
    }, [userId, isAdmin, mergeMessage]);

    async function sendMessage(receiverId, content) {
        setError('');

        if (!receiverId || !content.trim()) return false;

        try {
            const { data, error } = await chatService.send(
                userId,
                receiverId,
                content
            );

            if (error) throw error;

            mergeMessage(data);
            return true;
        } catch (err) {
            setError(err.message);
            return false;
        }
    }

    return {
        contacts,
        messages,
        loading,
        connected,
        error,
        sendMessage
    };
}
