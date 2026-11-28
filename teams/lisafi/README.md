
# Lisafi — Visual Learning for Neurodivergent Children

# Built by: 
Linda Riziki - MERN Stack Developer
Salma Adam - Assistive Technology Engineer
Fionna Sibora - Algorithm Alcemist

## Problem & Impact
Children with autism and cognitive disabilities often struggle with text-heavy, cluttered educational tools. **Lisafi** provides a calm, colorful, visually heavy, and gamified interface with oversized tactile buttons and instant audio pronunciation so children can learn independently.

## Partner Track: Cloud (Powered by PrimeCloud)
Lisafi is containerized using a lightweight Nginx `Dockerfile` and deployed on **PrimeCloud** (`primecloud.cloud`) for fast, reliable global delivery to schools and families.

## How to Use (3-Step Demo)
1. **Dashboard:** Open the app and tap the animated **PLAY** button under *"LISAFI — Let's have fun!"*.
2. **Choose Category:** Tap either the animated **Fruits** or **Shapes** card.
3. **Interactive Learning:** Tap any visual card (**Banana, Pineapple, Mango, Strawberry** or **Triangle, Circle, Star, Rectangle**) to see visual feedback and hear the word spoken aloud.

## Local Setup & PrimeCloud Deployment
### Run Locally with Docker
```bash
docker build -t lisafi .
docker run -p 8080:80 lisafi
