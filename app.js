Рекомендуем приложение Gmail
Надежно, быстро и удобно
Открыть
(без темы)
A
Artem Ahmetov
кому: я
4 часа назадПодробнее...
let model;
const NAMES = ['bi', 'ca', 'do'];
const RU = { bi: '🐦 Птица', ca: '🐱 Кот', do: '🐶 Собака' };

async function loadModel() {
try {
document.getElementById('status').innerText = 'Загрузка модели...';
model = await tflite.loadTFLiteModel('model.tflite');
document.getElementById('result').innerText = 'Модель загружена ✅';
document.getElementById('status').innerText = '';
} catch (e) {
document.getElementById('result').innerText = 'Ошибка загрузки модели';
document.getElementById('status').innerText = e.message;
}
}

document.getElementById('start').onclick = async () => {
const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
document.getElementById('video').srcObject = stream;
};

document.getElementById('snap').onclick = async () => {
const v = document.getElementById('video');
const canvas = document.createElement('canvas');
canvas.width = 256; canvas.height = 256;
canvas.getContext('2d').drawImage(v, 0, 0, 256, 256);
await predict(canvas);
};

document.getElementById('file').onchange = async (e) => {
const img = document.createElement('img');
img.src = URL.createObjectURL(e.target.files[0]);
img.onload = async () => {
const canvas = document.createElement('canvas');
canvas.width = 256; canvas.height = 256;
canvas.getContext('2d').drawImage(img, 0, 0, 256, 256);
await predict(canvas);
};
};

async function predict(canvas) {
try {
const tensor = tf.browser.fromPixels(canvas).expandDims(0).toFloat().div(255);
const out = model.predict(tensor);
const preds = await out.data();
const idx = preds.indexOf(Math.max(...preds));
const cls = NAMES[idx];
const conf = (preds[idx] * 100).toFixed(1);
document.getElementById('result').innerText = RU[cls] + ' (' + conf + '%)';
} catch (e) {
document.getElementById('result').innerText = 'Ошибка: ' + e.message;
}
}
