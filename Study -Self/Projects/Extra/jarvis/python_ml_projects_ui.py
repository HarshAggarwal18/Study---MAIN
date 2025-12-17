import flet as ft
import pyttsx3
import speech_recognition as sr
import threading

# Initialize TTS Engine
engine = pyttsx3.init('sapi5')
voices = engine.getProperty('voices')
engine.setProperty('voice', voices[0].id)

def speakUI(text: str):
    engine.say(text)
    engine.runAndWait()

# Adds a styled message bubble to the chat
def add_message(conversation: ft.ListView, text: str, is_user: bool = False):
    bubble = ft.Container(
        content=ft.Text(text, selectable=True, size=16, color="white" if is_user else "black"),
        padding=15,
        margin=ft.margin.symmetric(vertical=6, horizontal=12),
        bgcolor="#007AFF" if is_user else "#E5E5EA",  # blue for user, light gray for Jarvis
        border_radius=ft.border_radius.all(18),
        alignment=ft.alignment.center_right if is_user else ft.alignment.center_left,
        width=500,
    )

    row = ft.Row([bubble], alignment="end" if is_user else "start")
    conversation.controls.append(row)
    conversation.update()

# Handles speech input and system response
def listen_and_respond(conversation: ft.ListView, page: ft.Page):
    r = sr.Recognizer()
    with sr.Microphone() as source:
        try:
            add_message(conversation, "🎤 Listening...", is_user=False)
            audio = r.listen(source, timeout=5)
            command = r.recognize_google(audio)

            add_message(conversation, command, is_user=True)

            response = f"✅ Jarvis heard: {command}"
            add_message(conversation, response, is_user=False)
            speakUI(response)

        except sr.WaitTimeoutError:
            add_message(conversation, "⚠️ No speech detected!", is_user=False)
        except Exception as e:
            add_message(conversation, f"❌ Error: {str(e)}", is_user=False)

def main(page: ft.Page):
    page.title = "Jarvis Assistant"
    page.bgcolor = "#121212"  # Dark modern background
    page.horizontal_alignment = "center"
    page.vertical_alignment = "center"
    page.theme_mode = ft.ThemeMode.DARK
    page.window_width = 600
    page.window_height = 800

    conversation = ft.ListView(
        expand=True,
        spacing=10,
        auto_scroll=True,
        padding=20,
    )

    user_input = ft.TextField(
        hint_text="Type your message...",
        border_radius=25,
        filled=True,
        bgcolor="#1E1E1E",
        color="white",
        expand=True,
    )

    send_button = ft.ElevatedButton(
        "Send",
        bgcolor="#007AFF",
        color="white",
        on_click=lambda e: send_text(conversation, user_input),
        style=ft.ButtonStyle(shape=ft.RoundedRectangleBorder(radius=25)),
    )

    mic_button = ft.ElevatedButton(
        "Mic",
        bgcolor="#34C759",
        color="white",
        on_click=lambda e: threading.Thread(
            target=listen_and_respond,
            args=(conversation, page),
            daemon=True,
        ).start(),
        style=ft.ButtonStyle(shape=ft.RoundedRectangleBorder(radius=25)),
    )

    def send_text(conversation, user_input):
        command = user_input.value.strip()
        if command:
            add_message(conversation, command, is_user=True)
            user_input.value = ""
            user_input.update()
            response = f"🤖 Jarvis: I received '{command}'"
            add_message(conversation, response, is_user=False)
            speakUI(response)

    input_bar = ft.Container(
        content=ft.Row(
            [user_input, mic_button, send_button],
            alignment="center",
        ),
        padding=10,
        border_radius=30,
        bgcolor="#1C1C1E",
    )

    page.add(
        ft.Column(
            [
                ft.Container(
                    ft.Text("🤖 Jarvis Assistant", size=22, weight=ft.FontWeight.BOLD, color="white"),
                    alignment=ft.alignment.center,
                    padding=15,
                    bgcolor="#1C1C1E",
                    border_radius=12,
                ),
                ft.Container(conversation, expand=True, bgcolor="#000000", border_radius=12, margin=10),
                input_bar
            ],
            expand=True,
        )
    )

ft.app(target=main)
