const socket = new SockJS('/chat');

const stompClient = Stomp.over(socket);

stompClient.connect({}, () => {

    stompClient.subscribe('/topic/messages', (response) => {

        const message = JSON.parse(response.body);

        document.getElementById('messages').innerHTML += `
            <div>
                <b>${message.sender}</b>: ${message.content}
            </div>
        `;
    });
});

function sendMessage() {

    const input = document.getElementById('message');

    stompClient.send('/app/send', {}, JSON.stringify({
        sender: 'Akash',
        content: input.value
    }));

    input.value = '';
}