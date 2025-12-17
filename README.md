# Aurelius
> **Your Daily Dose of Wisdom**

**A minimalist wisdom generator that delivers daily inspiration directly to your notification tray.**

**Aurelius** is designed to build a habit of reflection in a distracted world. It fetches profound quotes from an external API, displays them in a distraction-free "Zen" interface with moody backgrounds, and allows users to schedule a daily notification at their preferred time to ensure consistent practice.

---

## Key Features

* **Custom Daily Reminders:** Users can set a specific time (e.g., 8:30 AM) for their daily quote using a native Time Picker.
* **Dynamic Backgrounds:** The app cycles through a curated list of high-quality, moody "Stoic" wallpapers (mountains, fog, forests) on every refresh.
* **API Integration:** Fetches fresh wisdom dynamically from the `dummyjson` Quotes API.
* **Zen UI:** A clean interface with distinct iconography (Greek Pillar, Bells) and transparent controls.
* **Offline Mode:** Includes fallback quotes so the app provides wisdom even without an internet connection.

---

## Screenshots

| **Daily Wisdom** |  **Time Picker** |
|:---:|:---:|
| <img src="./assets/screenshot1.png" width="200" />   <img src="./assets/screenshot2.png" width="200" /> | <img src="./assets/screenshot3.png" width="200" /> |

---

## Tech Stack

This project was built using the **Expo** framework for rapid cross-platform development.

* **Framework:** [React Native](https://reactnative.dev/) (Expo SDK)
* **Notifications:** `expo-notifications` (Local scheduling logic)
* **Time Picker:** `@react-native-community/datetimepicker`
* **Icons:** `Ionicons` & `MaterialCommunityIcons`
* **API:** `fetch` (Consuming RESTful endpoints)

---

## Installation

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/Aurelius.git](https://github.com/your-username/Aurelius.git)
    cd Aurelius
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the app:**
    ```bash
    npx expo start
    ```

---

**Built with ❤️ using React Native & Expo.**