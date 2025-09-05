const sum = document.querySelector('#sum'),
usd = document.querySelector('#usd')

usd.addEventListener('input', () => {
    const request = new XMLHttpRequest();
    request.open('GET', '/AMALIYOT/json/addjson.json');
    request.send();

    request.addEventListener('load', () => {
        if (request.status === 200) {
            const data = JSON.parse(request.response);
            if (!isNaN(usd.value) && usd.value.trim() !== '') {
                sum.value = (parseFloat(usd.value) * data.hozir.usd).toFixed(2);
            } else {
                sum.value = '';
            }
        } else {
            sum.value = 'Error';
        }
    });
});
