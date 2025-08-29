import events from './PubSub.mjs';

document.addEventListener('DOMContentLoaded', function() {
    function showModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    function hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    const showLoginHelp = document.getElementById('show-login-help');
    showLoginHelp.addEventListener("click", () => showModal('login-help'));

    const hideLoginHelp = document.getElementById('hide-login-help');
    hideLoginHelp.addEventListener("click", () => hideModal('login-help'));



    if (window['WebSocket']) {
        const loginForm = document.getElementById('login-form');

        const nickname = loginForm.elements['nickname'];
        const password = loginForm.elements['password'];
        const createChat = loginForm.elements['createChat'];
        const confirmPassword = loginForm.elements['confirmPassword'];
        const apikey = loginForm.elements['apikey'];

        nickname.addEventListener("input",  function () {
            if (this.validity.patternMismatch) {
                this.setCustomValidity('The word begins with a capital letter and can contain from 2 to 14 lowercase letters.');
            } else {
                this.setCustomValidity("");
            }
        });

        password.addEventListener("input",  function () {
            if (this.validity.patternMismatch) {
                this.setCustomValidity('Has minimum 8 characters in length. At least one uppercase English letter. At least one lowercase English letter. At least one digit. At least one special character.');
            } else {
                this.setCustomValidity("");
            }
        });

        confirmPassword.addEventListener("input",  function () {
            if (password.value !== this.value) {
                this.setCustomValidity('The password was repeated incorrectly.');
            } else {
                this.setCustomValidity("");
            }
        });

        apikey.addEventListener("input",  function () {
            if (createChat.checked && this.validity.patternMismatch) {
                this.setCustomValidity('Incorrect API Key format.');
            } else {
                this.setCustomValidity("");
            }
        });

        createChat.addEventListener('change', function() {
            const createChatParams = loginForm.querySelectorAll('.create-chat-params');
            createChatParams.forEach(e => e.style.display = this.checked ? 'block': 'none');
        })

        loginForm.onsubmit = (e) => {
            e.preventDefault();

            if (createChat.checked) {
                // Create new chat
                console.log('Create new chat');
                if (password.value !== confirmPassword.value) {
                    confirmPassword.setCustomValidity('The password was repeated incorrectly.');
                    confirmPassword.reportValidity();
                    console.log('The password was repeated incorrectly.');
                    return;
                }

                // b5052786-fc50-49ae-ac8c-f9b10d1f0c2b
                if (!apikey.value || apikey.validity.patternMismatch) {
                    apikey.setCustomValidity('Incorrect API Key format.');
                    apikey.reportValidity();
                    console.log('Incorrect API Key format.');
                    return;
                }

                console.log("Submit create new chat request.");

                events.publish('app-create-chat', {
                    nickname: nickname.value,
                    password: password.value,
                    apikey: apikey.value
                });
            } else {
                // Connect to the chat
                console.log("Submit connect to the chat request.");

                events.publish('app-connect-chat', {
                    nickname: nickname.value,
                    password: password.value
                });
            }
        };
    } else {
        alert('Not supporting websockets');
    }
});


