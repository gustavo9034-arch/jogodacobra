document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    const storedUser = JSON.parse(localStorage.getItem('user'));

    if (storedUser && username === storedUser.username && password === storedUser.password) {
        message.style.color = 'green';
        message.textContent = 'Login bem-sucedido!';
        localStorage.setItem('currentUser', username);
        const highscore = localStorage.getItem(`highscore_${username}`) || 0;
        
        message.textContent += ` | Melhor pontuação: ${highscore}`;

        setTimeout (() => {
            window.location.href = 'indexcobra.html';
        }, 3000);
    } else {
        message.style.color = 'red';
        message.textContent = 'Usuário ou senha inválidos.';
    }
});