/* ==========================================================================
   chat.js - Логіка чату
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const messagesContainer = document.getElementById('messages-container');
    const messageInput = document.getElementById('message-input');
    const sendBtn = document.getElementById('send-btn');
    const clearChatBtn = document.getElementById('clear-chat');
    const typingIndicator = document.getElementById('typing-indicator');
    const quickReplies = document.querySelectorAll('.chip');

    // Mock bot responses
    const botResponses = [
        "Цікаве питання! Дозвольте мені подумати...",
        "Ось що я знайшов з цього приводу.",
        "Чи можу я уточнити деякі деталі?",
        "Я - ШІ асистент 'Хвилька'. Можу допомогти з текстом, кодом або відповісти на запитання.",
        "Ха-ха, непогано! Ось вам анекдот: Чому програмісти плутають Хелловін і Різдво? Тому що Oct 31 == Dec 25.",
        "Звичайно, давайте подивимось на ваш код. Що саме не працює?",
        "Я завжди готовий допомогти. Звертайтеся!",
        "На жаль, у мене немає доступу до реального інтернету в цій демо-версії, але я намагатимусь бути корисним."
    ];

    function getRandomResponse(text) {
        // Specific responses for quick replies
        if (text.toLowerCase().includes('вмієш')) {
            return botResponses[3];
        }
        if (text.toLowerCase().includes('анекдот')) {
            return botResponses[4];
        }
        if (text.toLowerCase().includes('код')) {
            return botResponses[5];
        }
        // Random response for other inputs
        const randomIndex = Math.floor(Math.random() * botResponses.length);
        return botResponses[randomIndex];
    }

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        
        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;
        
        messageDiv.appendChild(contentDiv);
        
        // Insert message before typing indicator if it exists and is visible
        if (typingIndicator.style.display !== 'none' && sender === 'bot') {
             messagesContainer.insertBefore(messageDiv, typingIndicator);
        } else {
            messagesContainer.appendChild(messageDiv);
        }
        
        // Ensure typing indicator stays at the bottom
        messagesContainer.appendChild(typingIndicator);
        
        scrollToBottom();
    }

    function showTypingIndicator() {
        typingIndicator.style.display = 'block';
        scrollToBottom();
    }

    function hideTypingIndicator() {
        typingIndicator.style.display = 'none';
    }

    function handleSend() {
        const text = messageInput.value.trim();
        if (!text) return;

        // Add user message
        addMessage(text, 'user');
        
        // Clear input and reset height
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Simulate Bot typing and response
        showTypingIndicator();
        
        // Delay 800 - 1200ms
        const delay = Math.floor(Math.random() * 400) + 800;
        
        setTimeout(() => {
            hideTypingIndicator();
            const responseText = getRandomResponse(text);
            addMessage(responseText, 'bot');
        }, delay);
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleSend);

    messageInput.addEventListener('keydown', (e) => {
        // Send on Enter (without Shift) on PC
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    });

    clearChatBtn.addEventListener('click', () => {
        // Keep only the first bot message
        const firstMessage = messagesContainer.querySelector('.message');
        messagesContainer.innerHTML = '';
        if (firstMessage) {
            messagesContainer.appendChild(firstMessage);
        }
        messagesContainer.appendChild(typingIndicator);
    });

    quickReplies.forEach(chip => {
        chip.addEventListener('click', () => {
            messageInput.value = chip.textContent;
            handleSend();
        });
    });
});

/* ==========================================================================
   main.js - Загальна логіка (тема, авторозширення поля вводу)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    
    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.body.classList.replace('light-theme', 'dark-theme');
        updateThemeIcons('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        
        if (isDark) {
            document.body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
            updateThemeIcons('light');
        } else {
            document.body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
            updateThemeIcons('dark');
        }
    });

    function updateThemeIcons(theme) {
        if (theme === 'dark') {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }
    
    // Auto-resize textarea
    const textarea = document.getElementById('message-input');
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value === '') {
            this.style.height = 'auto';
        }
    });
});
