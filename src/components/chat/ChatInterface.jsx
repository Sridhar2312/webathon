import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import { FaPaperPlane, FaShieldAlt, FaEllipsisV, FaPhoneAlt, FaVideo } from 'react-icons/fa';
import { useChat } from '../../context/ChatContext';

const ChatInterface = () => {
    const location = useLocation();
    const { chats, sendMessage, startChat, markAsRead } = useChat();
    const [activeChatId, setActiveChatId] = useState(null);
    const [message, setMessage] = useState("");
    const messagesEndRef = useRef(null);

    // Initialize active chat
    useEffect(() => {
        if (location.state?.seller) {
            const { seller, itemTitle } = location.state;
            const chatId = startChat(seller, itemTitle);
            setActiveChatId(chatId);

            // Check if it's a new empty chat to pre-fill
            const chat = chats.find(c => c.id === chatId);
            if (chat && chat.messages.length === 0) {
                setMessage(`Hi ${seller.name}, I'm interested in ${itemTitle}. Is it still available?`);
            }
        } else if (chats.length > 0 && !activeChatId) {
            setActiveChatId(chats[0].id);
        }
    }, [location.state, chats]);

    // Derived state
    const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

    useEffect(() => {
        if (activeChatId) {
            markAsRead(activeChatId);
        }
    }, [activeChatId, chats]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [activeChat?.messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!message.trim() || !activeChatId) return;
        sendMessage(activeChatId, message);
        setMessage("");
    };

    if (!activeChat) return <div className="p-5 text-center">Loading chats...</div>;

    return (
        <Container className="py-4 h-100">
            <Card className="border-0 shadow-lg overflow-hidden rounded-4 h-100" style={{ minHeight: '80vh' }}>
                <Row className="g-0 h-100">
                    {/* Sidebar */}
                    <Col md={4} className="border-end bg-light">
                        <div className="p-3 border-bottom bg-white">
                            <Form.Control type="search" placeholder="Search chats..." className="rounded-pill" />
                        </div>
                        <div className="overflow-auto" style={{ height: 'calc(80vh - 70px)' }}>
                            {chats.map((chat) => (
                                <div
                                    key={chat.id}
                                    onClick={() => setActiveChatId(chat.id)}
                                    className={`p-3 cursor-pointer hover-bg-light border-bottom ${activeChatId === chat.id ? 'bg-white border-start border-4 border-primary' : ''}`}
                                >
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="position-relative">
                                            <img src={chat.contact.avatar} alt={chat.contact.name} className="rounded-circle" width="48" height="48" />
                                            {chat.unread > 0 && <span className="position-absolute top-0 start-100 translate-middle p-1 bg-danger border border-light rounded-circle"></span>}
                                        </div>
                                        <div className="flex-grow-1 overflow-hidden">
                                            <div className="d-flex justify-content-between mb-1">
                                                <h6 className="fw-bold mb-0 text-truncate">{chat.contact.name}</h6>
                                                <small className="text-muted">{chat.time}</small>
                                            </div>
                                            <p className={`small mb-0 text-truncate ${chat.unread > 0 ? 'fw-bold text-dark' : 'text-muted'}`}>{chat.lastMsg}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Col>

                    {/* Chat Window */}
                    <Col md={8} className="d-flex flex-column h-100">
                        {/* Header */}
                        <div className="p-3 border-bottom d-flex justify-content-between align-items-center bg-white shadow-sm z-1">
                            <div className="d-flex align-items-center gap-3">
                                <img src={activeChat.contact.avatar} alt={activeChat.contact.name} className="rounded-circle" width="40" height="40" />
                                <div>
                                    <h6 className="fw-bold mb-0">{activeChat.contact.name}</h6>
                                    <small className="text-success"><span className="saved-indicator bg-success rounded-circle d-inline-block me-1" style={{ width: '8px', height: '8px' }}></span>Online</small>
                                </div>
                            </div>
                            <div className="text-muted d-flex gap-3">
                                <FaPhoneAlt className="cursor-pointer hover-text-primary" />
                                <FaVideo className="cursor-pointer hover-text-primary" />
                                <FaEllipsisV className="cursor-pointer hover-text-primary" />
                            </div>
                        </div>

                        {/* Safety Tip */}
                        <div className="bg-warning bg-opacity-10 p-2 text-center text-dark small border-bottom border-warning border-opacity-25">
                            <FaShieldAlt className="me-2" />
                            <strong>Safety Tip:</strong> Always meet in public campus areas (Library, Canteen) and verify the item before paying.
                        </div>

                        {/* Messages */}
                        <div className="flex-grow-1 p-4 overflow-auto bg-light d-flex flex-column gap-3">
                            {activeChat.messages.map((msg) => (
                                <div key={msg.id} className={`d-flex ${msg.sender === 'me' ? 'justify-content-end' : 'justify-content-start'}`}>
                                    <div className={`p-3 rounded-4 shadow-sm ${msg.sender === 'me' ? 'bg-primary text-white rounded-br-0' : 'bg-white text-dark rounded-bl-0'}`} style={{ maxWidth: '75%' }}>
                                        <p className="mb-1">{msg.text}</p>
                                        <div className={`small text-end ${msg.sender === 'me' ? 'text-white-50' : 'text-muted'}`}>{msg.time}</div>
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="p-3 bg-white border-top">
                            <Form onSubmit={handleSend}>
                                <InputGroup>
                                    <Form.Control
                                        placeholder="Type a message..."
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        className="rounded-start-pill border-end-0 py-2 bg-light border-0"
                                        autoFocus
                                    />
                                    <Button variant="light" className="text-muted border-0 bg-light">
                                        <i className="bi bi-paperclip"></i>
                                    </Button>
                                    <Button type="submit" variant="primary" className="rounded-end-pill px-4" disabled={!message.trim()}>
                                        <FaPaperPlane />
                                    </Button>
                                </InputGroup>
                            </Form>
                        </div>
                    </Col>
                </Row>
            </Card>
        </Container>
    );
};

export default ChatInterface;
