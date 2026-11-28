const express = require('express');
const mqtt = require('mqtt');

const app = express();

const client = mqtt.connect('mqtt://broker.hivemq.com:1883');

const topic = 'roboticarm/esp32/demo2026/servo';

client.on('connect', () => {
    console.log('MQTT connected to broker!');
});

app.use(express.static(__dirname));

app.get('/servo', (req, res) => {
    const angle = Number(req.query.angle);

    if (!Number.isInteger(angle) || angle < 0 || angle > 180) {
        return res.status(400).send('Invalid angle');
    }

    if (!client.connected) {
        return res.status(503).send('MQTT not connected');
    }

    client.publish(topic, String(angle));

    console.log('Servo angle sent:', angle);

    res.send('Servo angle sent: ' + angle);
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Robotic Arm Server running on port 3000');
});