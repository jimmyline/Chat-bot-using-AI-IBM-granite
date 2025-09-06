// Fungsi untuk menangani pengiriman pesan
document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.querySelector('.input-box input');
    const sendButton = document.querySelector('.send-button');
    const messagesContainer = document.querySelector('.messages-container');
    
    // Fungsi untuk mengirim pesan
    function sendMessage() {
        const messageText = messageInput.value.trim();
        if (messageText === '') return;

        // Tambahkan pesan pengguna
        addMessage(messageText, 'user');

        // Kosongkan input
        messageInput.value = '';

        // Kirim pesan ke backend
        fetch('http://localhost:3000/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: messageText }),
        })
        .then(response => response.json())
        .then(data => {
         // cari string pertama yang tidak kosong
         const firstNonEmpty = data.reply.find(r => r.trim() !== '');
         addMessage(firstNonEmpty || "Maaf, saya tidak bisa menjawab sekarang.", 'bot');
        })

        .catch(error => {
            console.error("Error:", error);
            addMessage("Terjadi kesalahan koneksi ke server.", 'bot');
        });
    }
    
    // Fungsi untuk menambahkan pesan ke chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        if (sender === 'bot') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <p>${text}</p>
                    <span class="message-time">${getCurrentTime()}</span>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${text}</p>
                    <span class="message-time">${getCurrentTime()}</span>
                </div>
            `;
        }
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // Fungsi untuk mendapatkan waktu saat ini
    function getCurrentTime() {
        const now = new Date();
        return now.getHours().toString().padStart(2, '0') + ':' + 
               now.getMinutes().toString().padStart(2, '0');
    }
    
    // Event listener untuk tombol kirim
    sendButton.addEventListener('click', sendMessage);
    
    // Event listener untuk menekan Enter di input
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Event listener untuk item histori chat (opsional kalau sidebar dipakai)
    const historyItems = document.querySelectorAll('.history-item');
    historyItems.forEach(item => {
        item.addEventListener('click', function() {
            historyItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const chatTitle = this.querySelector('h4').textContent;
            document.querySelector('.chat-title h2').textContent = chatTitle;
            
            messagesContainer.scrollTop = 0;
        });
    });
});
