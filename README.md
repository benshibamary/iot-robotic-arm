# IoT-Based Robotic Arm Controller

## Project Overview
This project is an IoT-based robotic arm control system that allows users to control a servo motor through a web-based interface. The system uses an ESP32 microcontroller and MQTT communication to send control commands from a webpage to the robotic arm.

## Technologies Used
- ESP32
- Servo Motor
- HTML, CSS and JavaScript
- Node.js
- Express.js
- MQTT (HiveMQ)
- Wokwi Simulator
- GitHub and Vercel

## Working Principle
1. The user opens the robotic arm controller webpage.
2. The user adjusts the servo motor angle using a slider.
3. The webpage sends the selected angle to the Node.js server.
4. The server publishes the angle through the MQTT broker.
5. The ESP32 receives the command through MQTT.
6. The servo motor rotates to the selected angle.

## Features
- Web-based servo motor control
- Wireless communication using MQTT
- ESP32-based control
- Adjustable servo angle from 0° to 180°
- Online simulation using Wokwi

## Project Structure
- `index.html` – Web-based control interface
- `server.js` – Node.js server and MQTT communication
- `package.json` – Project dependencies
- `package-lock.json` – Dependency version details
- `.gitignore` – Files excluded from Git tracking

## Simulation
The project is currently tested using the Wokwi ESP32 simulator and a virtual servo motor.

## Future Improvements
- Control multiple servo motors
- Design a complete robotic arm with multiple joints
- Add real-time joint angle display
- Build a physical robotic arm prototype
- Improve communication security

## Author
Developed as an IoT-based robotic arm control project.
