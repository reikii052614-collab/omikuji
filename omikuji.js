const obj = document.getElementById('kuji');

function omikuji() {
    var kuji = ['大吉', '中吉', '小吉']
    a = Math.random();
    b = Math.floor(3*a);
    var message = kuji[b];
    var object = document.getElementById("kuji");
    object.innerText = message;
    var btn = document.getElementById("btn");
    btn.innerText = 'もう一度引く';
}
obj.style.color = 'red';