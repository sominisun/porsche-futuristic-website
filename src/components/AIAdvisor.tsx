'use client';

import { useState } from 'react';
import { Box, Container, Title, Text, TextInput, Button, Badge, Group } from '@mantine/core';
import { IconSparkles, IconSend, IconCar, IconPalette, IconBolt, IconCoin } from '@tabler/icons-react';
import styles from './AIAdvisor.module.css';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

const suggestedQuestions = [
    { icon: IconCar, text: 'Which model suits my lifestyle?', category: 'models' },
    { icon: IconBolt, text: 'Electric vs hybrid options?', category: 'performance' },
    { icon: IconPalette, text: 'Configuration recommendations', category: 'customize' },
    { icon: IconCoin, text: 'Financing options available', category: 'pricing' },
];

const mockResponses: Record<string, string> = {
    models: "Based on your preferences, I'd recommend the Taycan Sport Turismo for daily versatility with electric performance, or the 911 Carrera GTS for pure driving excitement. Would you like to explore either in our AR showroom?",
    performance: "The Taycan delivers up to 750 hp with instant torque and 300+ mile range. For those who prefer hybrid, the Panamera E-Hybrid combines a twin-turbo V6 with an electric motor for 700+ combined hp. Both offer the Porsche driving experience with different energy philosophies.",
    customize: "I can create a personalized configuration based on your style. Popular 2031 options include the Neural Interface package with gesture controls, Ambient Light Pro with 256 colors, and the AI-Enhanced Sound system. What matters most to you?",
    pricing: "We offer several ownership pathways: traditional financing from 2.9% APR, our Porsche Drive subscription from $2,200/mo, or the new AI-Optimized Lease that adjusts to your driving patterns. I can walk you through each option.",
};

export function AIAdvisor() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: "Hello! I'm your Porsche AI Advisor. I can help you find the perfect model, explore configurations, or answer any questions about our 2031 lineup. How may I assist you today?"
        }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: input,
        };

        // Simple mock response based on keywords
        let responseContent = "I'd be happy to help with that. Let me analyze your question and provide personalized recommendations...";

        if (input.toLowerCase().includes('model') || input.toLowerCase().includes('car')) {
            responseContent = mockResponses.models;
        } else if (input.toLowerCase().includes('electric') || input.toLowerCase().includes('hybrid')) {
            responseContent = mockResponses.performance;
        } else if (input.toLowerCase().includes('config') || input.toLowerCase().includes('color')) {
            responseContent = mockResponses.customize;
        } else if (input.toLowerCase().includes('price') || input.toLowerCase().includes('finance')) {
            responseContent = mockResponses.pricing;
        }

        const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: responseContent,
        };

        setMessages(prev => [...prev, userMessage, assistantMessage]);
        setInput('');
    };

    const handleSuggestion = (category: string) => {
        const question = suggestedQuestions.find(q => q.category === category);
        if (question) {
            setInput(question.text);
        }
    };

    return (
        <section className={styles.section}>
            <Container size="lg">
                {/* Header */}
                <Box className={styles.header}>
                    <Badge className={styles.aiBadge}>
                        <IconSparkles size={14} />
                        AI-Powered
                    </Badge>
                    <Title order={2} className={styles.title}>
                        Your Personal Advisor
                    </Title>
                    <Text className={styles.subtitle}>
                        Get intelligent recommendations powered by neural network technology
                    </Text>
                </Box>

                {/* Chat Interface */}
                <div className={styles.chatContainer}>
                    {/* Messages */}
                    <div className={styles.messagesArea}>
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`${styles.message} ${message.role === 'user' ? styles.userMessage : styles.assistantMessage}`}
                            >
                                {message.role === 'assistant' && (
                                    <div className={styles.avatar}>
                                        <IconSparkles size={18} />
                                    </div>
                                )}
                                <div className={styles.messageContent}>
                                    <Text>{message.content}</Text>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Suggested Questions */}
                    <div className={styles.suggestions}>
                        {suggestedQuestions.map((question) => (
                            <button
                                key={question.category}
                                className={styles.suggestionBtn}
                                onClick={() => handleSuggestion(question.category)}
                            >
                                <question.icon size={16} />
                                <span>{question.text}</span>
                            </button>
                        ))}
                    </div>

                    {/* Input Area */}
                    <div className={styles.inputArea}>
                        <TextInput
                            value={input}
                            onChange={(e) => setInput(e.currentTarget.value)}
                            placeholder="Ask me anything about Porsche..."
                            className={styles.input}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSend();
                            }}
                        />
                        <Button
                            onClick={handleSend}
                            className={styles.sendBtn}
                            disabled={!input.trim()}
                        >
                            <IconSend size={18} />
                        </Button>
                    </div>

                    {/* Bottom notice */}
                    <Text className={styles.notice}>
                        AI responses are for guidance only. Final specifications should be confirmed with your Porsche consultant.
                    </Text>
                </div>

                {/* Features */}
                <Group justify="center" gap={40} className={styles.features}>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>🧠</span>
                        <Text className={styles.featureText}>Neural Learning</Text>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>🌐</span>
                        <Text className={styles.featureText}>35+ Languages</Text>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>⚡</span>
                        <Text className={styles.featureText}>Instant Response</Text>
                    </div>
                    <div className={styles.feature}>
                        <span className={styles.featureIcon}>🔒</span>
                        <Text className={styles.featureText}>Privacy-First</Text>
                    </div>
                </Group>
            </Container>
        </section>
    );
}
