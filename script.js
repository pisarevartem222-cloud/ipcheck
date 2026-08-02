fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => {
        document.getElementById('ip-display').textContent = `IP: ${data.ip}`;
    });