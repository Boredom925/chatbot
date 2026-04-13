import './style.css';

const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const messagesList = document.getElementById('messages-list');
const sendBtn = document.getElementById('send-btn');

// Using a static conversation ID for simplicity in this demo
const conversationId = 'default-session'; 
const backendUrl = 'http://localhost:3000/api/chat';

function createMessageElement(text, isUser = false) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
  
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = isUser ? 'U' : '✦';
  
  const content = document.createElement('div');
  content.className = 'message-content';
  
  // Basic markdown handling: replace newlines with <br> for simple formatting
  content.innerHTML = text.replace(/\n/g, '<br>');
  
  msgDiv.appendChild(avatar);
  msgDiv.appendChild(content);
  
  return msgDiv;
}

function showTypingIndicator() {
  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot-message typing-container';
  typingDiv.id = 'typing-indicator';
  
  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = '✦';
  
  const content = document.createElement('div');
  content.className = 'message-content typing-indicator';
  content.innerHTML = '<span></span><span></span><span></span>';
  
  typingDiv.appendChild(avatar);
  typingDiv.appendChild(content);
  
  messagesList.appendChild(typingDiv);
  scrollToBottom();
}

function removeTypingIndicator() {
  const typingDiv = document.getElementById('typing-indicator');
  if (typingDiv) {
    typingDiv.remove();
  }
}

function scrollToBottom() {
  const container = document.querySelector('.chat-container');
  container.scrollTop = container.scrollHeight;
}

chatForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const text = chatInput.value.trim();
  if (!text) return;
  
  // 1. Add user message to UI
  messagesList.appendChild(createMessageElement(text, true));
  chatInput.value = '';
  scrollToBottom();
  
  // 2. Show typing indicator
  showTypingIndicator();
  
  // Disable input while waiting
  chatInput.disabled = true;
  sendBtn.disabled = true;
  
  try {
    // 3. Send message to backend
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: text, conversationId })
    });
    
    removeTypingIndicator();
    
    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // 4. Add bot response to UI
    messagesList.appendChild(createMessageElement(data.text, false));
    
  } catch (error) {
    console.error('Error:', error);
    removeTypingIndicator();
    messagesList.appendChild(createMessageElement('Sorry, I encountered an error communicating with the server.', false));
  } finally {
    // Re-enable input
    chatInput.disabled = false;
    sendBtn.disabled = false;
    chatInput.focus();
    scrollToBottom();
  }
});
