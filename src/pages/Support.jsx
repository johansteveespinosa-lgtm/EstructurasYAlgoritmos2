import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Headphones, Send, MessageCircle,
    UserRound, ShieldCheck, ArrowLeft
} from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { useChat } from '../hooks/useChat';
import styles from './Support.module.scss';

export default function Support() {
    const { user, isAdmin } = useAuth();

    const {
        contacts,
        messages,
        loading,
        connected,
        error,
        sendMessage
    } = useChat(user?.id, isAdmin);

    const [selected, setSelected] = useState(null);
    const [content, setContent] = useState('');
    const [busy, setBusy] = useState(false);
    const endRef = useRef(null);

    useEffect(() => {
        if (contacts.length && !contacts.some(c => c.id === selected)) {
            setSelected(contacts[0].id);
        }
    }, [contacts, selected]);

    const contact = contacts.find(c => c.id === selected);

    const conversation = messages.filter(message =>
        (
            message.sender_id === user?.id &&
            message.receiver_id === selected
        ) ||
        (
            message.sender_id === selected &&
            message.receiver_id === user?.id
        )
    );

    useEffect(() => {
        endRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }, [messages, selected]);

    async function handleSubmit(event) {
        event.preventDefault();

        if (busy || !content.trim() || !selected) return;

        setBusy(true);

        try {
            const success = await sendMessage(selected, content);

            if (success) setContent('');
        } finally {
            setBusy(false);
        }
    }

    function lastMessage(contactId) {
        return messages.filter(message =>
            message.sender_id === contactId ||
            message.receiver_id === contactId
        ).at(-1);
    }

    return (
        <main className={`container ${styles.support}`}>
            <Link
                className={styles.back}
                to={isAdmin ? '/admin' : '/cuenta'}
            >
                <ArrowLeft size={18} /> Volver
            </Link>

            <h1>
                {isAdmin ? 'Centro de mensajes' : 'Soporte TechStore'}
            </h1>

            <p className="text-muted">
                {isAdmin
                    ? 'Gestiona las conversaciones con tus clientes.'
                    : 'Estamos aquí para ayudarte con tus compras.'}
            </p>

            <div className={styles.connection}>
                <span className={connected ? styles.online : styles.offline} />

                {connected
                    ? 'Chat conectado en tiempo real'
                    : 'Conectando al servicio de chat...'}
            </div>

            {error && (
                <p role="alert" className={styles.error}>{error}</p>
            )}

            <div className={styles.layout}>
                <aside className={styles.contacts}>
                    <h2>
                        {isAdmin ? 'Clientes' : 'Equipo de soporte'}
                    </h2>

                    {loading && <p>Cargando contactos...</p>}

                    {!loading && !contacts.length && (
                        <p className="text-muted">
                            No hay contactos disponibles.
                        </p>
                    )}

                    {contacts.map(item => {
                        const last = lastMessage(item.id);

                        return (
                            <button
                                key={item.id}
                                className={`${styles.contact} ${selected === item.id ? styles.active : ''}`}
                                onClick={() => setSelected(item.id)}
                            >
                                <div className={styles.avatar}>
                                    {isAdmin
                                        ? <UserRound size={22} />
                                        : <Headphones size={22} />}
                                </div>

                                <div className={styles.contactInfo}>
                                    <strong>{item.full_name}</strong>

                                    <small>
                                        {last?.content ||
                                            (isAdmin ? 'Cliente' : 'Administrador')}
                                    </small>
                                </div>
                            </button>
                        );
                    })}
                </aside>

                <section className={styles.chat}>
                    {contact ? (
                        <>
                            <header className={styles.chatHeader}>
                                <div className={styles.avatar}>
                                    {isAdmin
                                        ? <UserRound />
                                        : <Headphones />}
                                </div>

                                <div>
                                    <strong>{contact.full_name}</strong>

                                    <p>
                                        {isAdmin
                                            ? 'Cliente TechStore'
                                            : 'Equipo de soporte'}
                                    </p>
                                </div>

                                <ShieldCheck
                                    className={styles.shield}
                                    size={23}
                                />
                            </header>

                            <div className={styles.messages}>
                                {!conversation.length && (
                                    <div className={styles.welcome}>
                                        <MessageCircle size={55} strokeWidth={1.3} />
                                        <h3>Inicia una conversación</h3>
                                        <p>Envía un mensaje para comenzar.</p>
                                    </div>
                                )}

                                {conversation.map(message => {
                                    const mine = message.sender_id === user.id;

                                    return (
                                        <div
                                            key={message.id}
                                            className={`${styles.messageRow} ${mine ? styles.mine : ''}`}
                                        >
                                            <div className={styles.bubble}>
                                                <p>{message.content}</p>

                                                <small>
                                                    {new Date(message.created_at)
                                                        .toLocaleTimeString('es-CO', {
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                </small>
                                            </div>
                                        </div>
                                    );
                                })}

                                <div ref={endRef} />
                            </div>

                            <form
                                className={styles.composer}
                                onSubmit={handleSubmit}
                            >
                                <input
                                    placeholder="Escribe tu mensaje..."
                                    aria-label="Mensaje"
                                    maxLength={1000}
                                    value={content}
                                    onChange={e => setContent(e.target.value)}
                                    disabled={busy}
                                    required
                                />

                                <button
                                    className="btn-primary"
                                    aria-label="Enviar mensaje"
                                    disabled={busy || !content.trim()}
                                >
                                    <Send size={20} />
                                    <span>Enviar</span>
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className={styles.welcome}>
                            <Headphones size={65} strokeWidth={1.3} />
                            <h3>Centro de soporte</h3>
                            <p>Selecciona un contacto para comenzar.</p>
                        </div>
                    )}
                </section>
            </div>

            <p className={styles.privacy}>
                <ShieldCheck size={17} />
                Conversaciones privadas almacenadas en TechStore.
            </p>
        </main>
    );
}
