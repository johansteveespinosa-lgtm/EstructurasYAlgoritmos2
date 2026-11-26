import { supabase } from './supabase';

export const chatService = {
    contacts(isAdmin, userId) {
        return supabase
            .from('profiles')
            .select('id, full_name, role')
            .eq('role', isAdmin ? 'customer' : 'admin')
            .neq('id', userId)
            .order('full_name');
    },

    messages() {
        return supabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: true })
            .order('id', { ascending: true });
    },

    send(senderId, receiverId, content) {
        return supabase
            .from('messages')
            .insert({
                sender_id: senderId,
                receiver_id: receiverId,
                content: content.trim()
            })
            .select()
            .single();
    },

    subscribe(userId, callback, onStatus) {
        return supabase
            .channel(`techstore-chat-${userId}`)
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `receiver_id=eq.${userId}`
                },
                payload => callback(payload.new)
            )
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'messages',
                    filter: `sender_id=eq.${userId}`
                },
                payload => callback(payload.new)
            )
            .subscribe(onStatus);
    }
};
