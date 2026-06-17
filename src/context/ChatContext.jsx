import React, { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

const INITIAL_CHATS = [
    {
        id: 1,
        contact: { name: "Rahul Sharma", avatar: "https://ui-avatars.com/api/?name=Rahul+S" },
        messages: [
            { id: 1, sender: "me", text: "Hi, is this book still available?", time: "10:00 AM" },
            { id: 2, sender: "them", text: "Yes, it is! When can you pick it up?", time: "10:05 AM" },
        ],
        lastMsg: "Yes, it is! When can you pick it up?",
        time: "10:05 AM",
        unread: 0,
    },
    {
        id: 2,
        contact: { name: "Priya Menon", avatar: "https://ui-avatars.com/api/?name=Priya+M" },
        messages: [
            { id: 1, sender: "them", text: "I can meet near the library.", time: "Yesterday" }
        ],
        lastMsg: "I can meet near the library.",
        time: "Yesterday",
        unread: 0,
    },
];

export const ChatProvider = ({ children }) => {
    const [chats, setChats] = useState(INITIAL_CHATS);

    const sendMessage = (chatId, text) => {
        setChats(prevChats => prevChats.map(chat => {
            if (chat.id === chatId) {
                const newMessage = {
                    id: Date.now(),
                    sender: "me",
                    text: text,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                };
                return {
                    ...chat,
                    messages: [...chat.messages, newMessage],
                    lastMsg: text,
                    time: newMessage.time
                };
            }
            return chat;
        }));

        // Simulate reply
        setTimeout(() => {
            receiveMessage(chatId);
        }, 1500 + Math.random() * 2000);
    };

    const receiveMessage = (chatId) => {
        const replies = [
            "Sure, that works for me!",
            "Can we meet at the cafeteria?",
            "Is the price negotiable?",
            "Okay, checking my schedule.",
            "Thanks for the info!"
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];

        setChats(prevChats => prevChats.map(chat => {
            if (chat.id === chatId) {
                const newMessage = {
                    id: Date.now() + 1,
                    sender: "them",
                    text: randomReply,
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                };
                return {
                    ...chat,
                    messages: [...chat.messages, newMessage],
                    lastMsg: randomReply,
                    time: newMessage.time,
                    unread: chat.unread + 1
                };
            }
            return chat;
        }));
    };

    const startChat = (seller, itemTitle) => {
        const existingChat = chats.find(c => c.contact.name === seller.name);
        if (existingChat) return existingChat.id;

        const newChat = {
            id: Date.now(),
            contact: { name: seller.name, avatar: seller.avatar },
            messages: [],
            lastMsg: "New Conversation",
            time: "Just now",
            unread: 0
        };

        setChats(prev => [newChat, ...prev]);
        return newChat.id;
    };

    const markAsRead = (chatId) => {
        setChats(prev => prev.map(chat =>
            chat.id === chatId ? { ...chat, unread: 0 } : chat
        ));
    };

    return (
        <ChatContext.Provider value={{ chats, sendMessage, startChat, markAsRead }}>
            {children}
        </ChatContext.Provider>
    );
};
