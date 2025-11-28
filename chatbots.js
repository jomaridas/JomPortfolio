// ================== GET ELEMENTS ==================
const chatBtn = document.getElementById("chat-btn");
const chatbox = document.getElementById("chatbox");
const chatClose = document.getElementById("chat-close");
const sendBtn = document.getElementById("send-btn");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const welcomeScreen = document.getElementById('welcome-screen');

// ================== TOGGLE CHATBOX ==================
chatBtn.addEventListener("click", () => {
    chatbox.style.display = chatbox.style.display === "flex" ? "none" : "flex";
});

chatClose.addEventListener("click", () => chatbox.style.display = "none");

document.addEventListener("click", (e) => {
    if (!chatbox.contains(e.target) && !chatBtn.contains(e.target)) {
        chatbox.style.display = "none";
    }
});

// ================== CONFIGURATION ==================
const API_KEY = "AIzaSyA8zT06IPiBqznQoAdCfLHzqulQtFdwZsc";
const MODEL_NAME = "gemini-2.5-flash-preview-09-2025";

const JOM_PROFILE_DATA = {
    name: "Jomari",
    about: `I am an enthusiastic, self-motivated, reliable, responsible, and hardworking person. 
I am a mature team worker, adaptable to challenging situations, and can work well both in a team and independently. 
I thrive under pressure, adhere to strict deadlines, and am always eager for new challenges and exciting opportunities. 
I am a fast learner, passionate about creativity, and open to relocation if work requires it. 
I live in Caloocan City and enjoy traveling, drawing, editing, and watching movies.`,
    
    hobbies: ["Watching movies", "Editing", "Drawing", "Traveling"],
    
    skills: {
        soft: ["Communication", "Creativity", "Time Management", "Technology", "Color Theory", "Problem Solving", "Planning and Organization", "Collaboration Skills", "Research", "Taking Criticism", "Adaptability", "Fast Learning"],
        hard: ["Free Hand", "Typography", "Layout", "Acrobat", "HTML/CSS", "Sketching"],
        appDev: "Building Android/iOS apps"
    },
    
    experience: [
        { years: "2023 - Current", role: "Layout Ads Creator" },
        { years: "2022 - 2022", role: "Sales/Technician" },
        { years: "2020 - 2021", role: "Stock Clerk" },
        { years: "2017 - 2019", role: "Delivery Rider" },
        { years: "2016 - 2016", role: "Cellphone Technician" }
    ],
    
    education: [
        { years: "2023", course: "Information Technology" },
        { years: "2016", course: "Electronics Course" }
    ],
    
    services: [
        { title: "Editing", description: "When you write a book, you spend day after day scanning and identifying the trees. When you’re done, you have to step back and look at the forest." },
        { title: "App Designer", description: "As a designer, it’s important to think beyond apps and websites. Even if you’re working primarily in the digital space, remember that you’re literally surrounded by design. From architecture to fashion, right down to the simplest everyday objects..." },
        { title: "Web Developer", description: "Good code is its own best documentation. As you're about to add a comment, ask yourself, 'How can I improve the code so that this comment isn't needed?' Improve the code and then document it to make it even clearer." }
    ],
    
    contact: {
        email: "jomariabubo.grc@gmail.com",
        phone: "09659516196",
        location: "Caloocan City",
        willingToRelocate: true
    }
};

const SYSTEM_INSTRUCTION_PROMPT = `You are JOM AI Assistant, an expert chatbot designed to answer questions about Jomari's professional background, skills, hobbies, experiences, and personal preferences. Use the following data as your sole knowledge source. Be helpful, concise, and professional.

Profile Data:
- Name: ${JOM_PROFILE_DATA.name}
- About Me: ${JOM_PROFILE_DATA.about}
- Hobbies: ${JOM_PROFILE_DATA.hobbies.join(', ')}
- Soft Skills: ${JOM_PROFILE_DATA.skills.soft.join(', ')}
- Hard Skills: ${JOM_PROFILE_DATA.skills.hard.join(', ')}
- App Development Skill: ${JOM_PROFILE_DATA.skills.appDev}
- Education:
${JOM_PROFILE_DATA.education.map(e => `  - ${e.years}: ${e.course}`).join('\n')}
- Experience:
${JOM_PROFILE_DATA.experience.map(e => `  - ${e.years}: ${e.role}`).join('\n')}
- Services Offered:
${JOM_PROFILE_DATA.services.map(s => `  - ${s.title}: ${s.description}`).join('\n')}
- Contact Email: ${JOM_PROFILE_DATA.contact.email}
- Contact Phone: ${JOM_PROFILE_DATA.contact.phone}
- Location: ${JOM_PROFILE_DATA.contact.location}
- Willing to Relocate: ${JOM_PROFILE_DATA.contact.willingToRelocate ? "Yes" : "No"}
`;

// ================== STATE ==================
let chatHistory = [];

// ================== UI FUNCTIONS ==================
function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendMessage(role, text, isLoading = false) {
    if (welcomeScreen && welcomeScreen.style.opacity !== '0') {
        welcomeScreen.style.opacity = '0';
        setTimeout(() => welcomeScreen.style.display = 'none', 500);
    }

    const isUser = role === 'user';
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${isUser ? 'user-msg' : 'bot-msg'} ${isLoading ? 'loading' : ''}`;
    msgDiv.textContent = isLoading ? "Typing..." : text;

    chatMessages.appendChild(msgDiv);
    scrollToBottom();
    return msgDiv;
}

// ================== LOGIC RESPONSES ==================
function getLogicResponse(userText) {
    const text = userText.toLowerCase();

    if (/(hi|hello|hey|how are you)/.test(text)) {
        return `Hello! I'm JOM AI, Jomari's assistant. I'm ready to chat and help you learn more about him. 😊`;
    }

    if (/how are you|what's up/.test(text)) {
        return `I'm doing great! Jomari is enthusiastic, hardworking, fast learner, loves creativity, and always seeks exciting challenges.`;
    }

    if (/hobby|hobbies|like to do|interests/.test(text)) {
        return `Jomari enjoys watching movies, editing, drawing, and traveling.`;
    }

    if (/where.*live|location/.test(text)) {
        return `Jomari currently lives in Caloocan City, and he is open to relocating if needed for work.`;
    }

    if (/skill|skills|expertise/.test(text)) {
        return `Jomari has strong soft skills like communication, creativity, problem-solving, and adaptability. His hard skills include Free Hand, Typography, Layout, Acrobat, HTML/CSS, and Sketching. He can also build Android/iOS apps.`;
    }

    if (/experience|work history|jobs/.test(text)) {
        return `Jomari has experience as a Layout Ads Creator, Sales/Technician, Stock Clerk, Delivery Rider, and Cellphone Technician.`;
    }

    if (/service|services|offer/.test(text)) {
        return `Jomari offers services in Editing, App Designing, and Web Development.`;
    }

    if (/travel|move|relocate/.test(text)) {
        return `Jomari loves traveling and is willing to relocate for work if required.`;
    }

    // Unknown question → fallback to AI
    return null;
}

// ================== CHAT HANDLER ==================
async function handleChat() {
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    appendMessage('user', text);
    chatHistory.push({ role: "user", parts: [{ text }] });

    sendBtn.disabled = true;
    const loadingBubble = appendMessage('bot', '', true);

    try {
        const logicAnswer = getLogicResponse(text);

        if (logicAnswer) {
            loadingBubble.remove();
            appendMessage('bot', logicAnswer);
            chatHistory.push({ role: "model", parts: [{ text: logicAnswer }] });
        } else {
            const payload = {
                contents: chatHistory,
                systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION_PROMPT }] },
                generationConfig: { temperature: 0.7, maxOutputTokens: 2000 }
            };

            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

            loadingBubble.remove();
            if (aiText) {
                appendMessage('bot', aiText);
                chatHistory.push({ role: "model", parts: [{ text: aiText }] });
            } else {
                appendMessage('bot', "❌ Response blocked or empty.");
            }
        }
    } catch (err) {
        loadingBubble.remove();
        appendMessage('bot', "❌ Something went wrong. Try again!");
        console.error(err);
    } finally {
        sendBtn.disabled = false;
        chatInput.focus();
    }
}

// ================== EVENT LISTENERS ==================
sendBtn.addEventListener("click", handleChat);
chatInput.addEventListener("keypress", e => {
    if (e.key === "Enter" && !e.shiftKey) handleChat();
});

// ================== CLEAR CHAT ==================
window.clearChat = () => {
    chatHistory = [];
    chatMessages.innerHTML = '';
    if (welcomeScreen) {
        welcomeScreen.style.display = 'flex';
        setTimeout(() => welcomeScreen.style.opacity = '1', 10);
    }
};
