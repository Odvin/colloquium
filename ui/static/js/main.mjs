document.addEventListener('DOMContentLoaded', function() {
    if (window['WebSocket']) {
        const loginForm = document.getElementById('login-form');

        console.log(loginForm.elements['nickname'].value);
        console.log(loginForm.elements['nickname'].labels[0].innerText);

        loginForm.elements['newChat'].addEventListener('change', function() {
            if (this.checked) {
                document.getElementById("chat-creation").style.display = 'block';
                console.log('Checkbox is checked!');
            } else {
                document.getElementById("chat-creation").style.display = 'none';
                console.log('Checkbox is unchecked!');
            }
        })


    } else {
        alert('Not supporting websockets');
    }
});


