import pyttsx3
import speech_recognition as sr
import datetime
import wikipedia
import webbrowser
import pywhatkit as wk
import os
import random
import cv2
import pyautogui
import time
import operator
import requests
import sys

# Initialize TTS engine
engine = pyttsx3.init('sapi5')
voices = engine.getProperty("voices")
engine.setProperty('voice', voices[0].id)  # Male voice, change to voices.id for female
engine.setProperty('rate', 150)

def speak(text):
    engine.say(text)
    engine.runAndWait()

def take_command():
    r = sr.Recognizer()
    with sr.Microphone() as source:
        print("Listening...")
        r.pause_threshold = 1
        audio = r.listen(source)
    try:
        print("Recognizing...")
        query = r.recognize_google(audio, language="en-in")
        print(f"User said: {query}\n")
    except Exception as e:
        print("Say that again please...")
        return "None"
    return query

def process_query(query):
    query = query.lower()
    response = ""

    if 'jarvis' in query:
        response = "Yes sir."
        speak(response)

    elif "who are you" in query:
        response = "My name is Jarvis. I can do everything that my creator programmed me to do."
        speak(response)

    elif "who created you" in query:
        response = "I do not know his name, but I was created using Python language, in Visual Studio Code."
        speak(response)

    elif "what is" in query:
        try:
            speak("Searching Wikipedia...")
            topic = query.replace("what is", "").strip()
            results = wikipedia.summary(topic, sentences=2)
            response = "According to Wikipedia, " + results
            speak(response)
        except Exception:
            response = "Sorry, I could not find information on that."
            speak(response)

    elif "who is" in query:
        try:
            speak("Searching Wikipedia...")
            topic = query.replace("who is", "").strip()
            results = wikipedia.summary(topic, sentences=2)
            response = "According to Wikipedia, " + results
            speak(response)
        except Exception:
            response = "Sorry, I could not find information on that."
            speak(response)

    elif "open google" in query:
        webbrowser.open("https://www.google.com")
        response = "Opening Google."
        speak(response)

    elif "search on google" in query:
        speak("What should I search?")
        qry = take_command().lower()
        webbrowser.open(f"https://www.google.com/search?q={qry}")
        try:
            results = wikipedia.summary(qry, sentences=1)
            response = results
            speak(response)
        except Exception:
            response = "Sorry, I could not find anything on Wikipedia."
            speak(response)

    elif "open youtube" in query:
        if "just open" in query:
            webbrowser.open("https://www.youtube.com")
            response = "Opening YouTube."
            speak(response)
        else:
            speak("What would you like to watch?")
            qrry = take_command().lower()
            wk.playonyt(qrry)
            response = f"Playing {qrry} on YouTube."
            speak(response)

    elif "search on youtube" in query:
        q = query.replace("search on youtube", "").strip()
        webbrowser.open(f"https://www.youtube.com/results?search_query={q}")
        response = f"Searching YouTube for {q}."
        speak(response)

    elif "close browser" in query:
        os.system("taskkill /f /im msedge.exe")  # Microsoft Edge
        os.system("taskkill /f /im chrome.exe")  # Chrome
        response = "Closed browser."
        speak(response)

    elif "open paint" in query:
        npath = "C:\\WINDOWS\\system32\\mspaint.exe"
        os.startfile(npath)
        response = "Opening Paint."
        speak(response)

    elif "close paint" in query:
        os.system("taskkill /f /im mspaint.exe")
        response = "Closing Paint."
        speak(response)

    elif "open notepad" in query:
        npath = "C:\\WINDOWS\\system32\\notepad.exe"
        os.startfile(npath)
        response = "Opening Notepad."
        speak(response)

    elif "close notepad" in query:
        os.system("taskkill /f /im notepad.exe")
        response = "Closing Notepad."
        speak(response)

    elif "open command prompt" in query:
        os.system("start cmd")
        response = "Opening Command Prompt."
        speak(response)

    elif "close command prompt" in query:
        os.system("taskkill /f /im cmd.exe")
        response = "Closing Command Prompt."
        speak(response)

    elif "play music" in query:
        music_dir = "E:\\Musics"  # Change this to your music folder path
        songs = os.listdir(music_dir)
        if songs:
            song = random.choice(songs)
            os.startfile(os.path.join(music_dir, song))
            response = f"Playing music: {song}"
        else:
            response = "No songs found in the directory."
        speak(response)

    elif "play iron man movie" in query:
        movie_path = "E:\\Movies\\IronMan.mp4"  # Change to your movie file path
        os.startfile(movie_path)
        response = "Playing Iron Man movie."
        speak(response)

    elif "close movie" in query:
        os.system("taskkill /f /im vlc.exe")
        response = "Closing movie."
        speak(response)

    elif "close music" in query:
        os.system("taskkill /f /im vlc.exe")
        response = "Closing music."
        speak(response)

    elif "what is the time" in query:
        strTime = datetime.datetime.now().strftime("%H:%M:%S")
        response = f"Sir, the time is {strTime}"
        speak(response)

    elif "shut down the system" in query:
        os.system("shutdown /s /t 5")
        response = "Shutting down the system."
        speak(response)

    elif "restart the system" in query:
        os.system("shutdown /r /t 5")
        response = "Restarting the system."
        speak(response)

    elif "lock the system" in query:
        os.system("rundll32.exe powrprof.dll,SetSuspendState 0,1,0")
        response = "Locking the system."
        speak(response)

    elif "hibernate the system" in query:
        os.system("shutdown /h")
        response = "Hibernating the system."
        speak(response)

    elif "open camera" in query:
        cap = cv2.VideoCapture(0)
        speak("Opening camera. Press ESC to close.")
        while True:
            ret, img = cap.read()
            cv2.imshow('webcam', img)
            k = cv2.waitKey(50)
            if k == 27:
                break
        cap.release()
        cv2.destroyAllWindows()
        response = "Camera closed."

    elif "go to sleep" in query:
        response = "Alright then, I am switching off."
        speak(response)
        sys.exit()

    elif "take screenshot" in query:
        speak('Tell me a name for the file.')
        name = take_command().lower()
        time.sleep(3)
        img = pyautogui.screenshot()
        img.save(f"{name}.png")
        response = "Screenshot saved."
        speak(response)

    elif "calculate" in query:
        try:
            r = sr.Recognizer()
            with sr.Microphone() as source:
                speak("Ready, please say your expression.")
                r.adjust_for_ambient_noise(source)
                audio = r.listen(source)
            expr = r.recognize_google(audio)
            print(f"Expression: {expr}")

            def get_operator_fn(op):
                return {
                    '+': operator.add,
                    '-': operator.sub,
                    'x': operator.mul,
                    'divided': operator.truediv
                }[op]

            def eval_binary_expr(op1, oper, op2):
                op1, op2 = int(op1), int(op2)
                return get_operator_fn(oper)(op1, op2)

            result = eval_binary_expr(*(expr.split()))
            response = f"Your result is {result}"
            speak(response)
        except:
            response = "Sorry, I couldn't calculate that."
            speak(response)

    elif "what is my ip address" in query:
        speak("Checking IP address...")
        try:
            ipAdd = requests.get('https://api.ipify.org').text
            response = f"Your IP address is {ipAdd}"
            speak(response)
        except Exception:
            response = "Network is weak, please try again later."
            speak(response)

    elif "volume up" in query:
        for _ in range(10):
            pyautogui.press("volumeup")
        response = "Volume increased."
        speak(response)

    elif "volume down" in query:
        for _ in range(10):
            pyautogui.press("volumedown")
        response = "Volume decreased."
        speak(response)

    elif "mute" in query:
        pyautogui.press("volumemute")
        response = "Volume muted."
        speak(response)

    elif "subscribe" in query:
        response = subscribe_channel()
    else:
        response = "I didn't understand that command."
        speak(response)

    return response

def subscribe_channel():
    speak("Everyone who is watching this video, please subscribe to our channel How To Manual for interesting tutorials and information.")
    pyautogui.hotkey('win')
    time.sleep(1)
    speak("Opening your browser")
    pyautogui.typewrite('chrome', 0.1)
    pyautogui.press('enter')
    time.sleep(2)
    speak("Opening YouTube")
    pyautogui.typewrite('youtube.com', 0.1)
    pyautogui.press('enter')
    time.sleep(3)
    speak("Clicking on the search bar")
    pyautogui.click(x=806, y=125)
    pyautogui.typewrite('How To Manual', 0.1)
    pyautogui.press('enter')
    time.sleep(3)
    speak("Here, you will see our channel")
    pyautogui.moveTo(971, 314, 1)
    pyautogui.moveTo(1688, 314, 1)
    speak("Click here to subscribe")
    pyautogui.click(x=1688, y=314)
    speak("If you do not see our channel, click on filter")
    pyautogui.click(x=490, y=201)
    speak("Now click on channel filter")
    pyautogui.click(x=712, y=361)
    speak("Here, you will surely see our channel")
    pyautogui.moveTo(971, 314, 1)
    pyautogui.moveTo(1688, 314, 1)
    speak("Click here to subscribe our channel")
    pyautogui.click(x=1688, y=314)
    return "Subscribed to How To Manual channel."
