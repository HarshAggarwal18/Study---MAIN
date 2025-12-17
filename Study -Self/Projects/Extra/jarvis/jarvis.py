import pyttsx3
import speech_recognition as sr
import datetime
import wikipedia
import webbrowser
import pywhatkit as wk
import os
##
import random
import cv2
import pyautogui
import time
import operator
import requests
import sys

# from python_ml_projects_ui import speakUI

#custiom import


# Initialize text-to-speech engine
engine = pyttsx3.init('sapi5')
voices = engine.getProperty("voices")
engine.setProperty('voice', voices[0].id)  # you can use voices[1].id for female voice
engine.setProperty('rate', 150)

# Speak function
def speak(audio):
    engine.say(audio)
    engine.runAndWait()

def wishMe():
    hour = int(datetime.datetime.now().hour)

    if hour >= 0 and hour < 12:
        speak("Good Morning!")
    elif hour >= 12 and hour < 18:
        speak("Good Afternoon!")
    else:
        speak("Good Evening!")

    speak("Ready to comply. What can I do for you?")

# Listen function
def takeCommand():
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


def subscribe_channel():
    print("Everyone who is watching this video, Please Subscribe to our channel 'How To Manual' for interesting tutorials and information.")
    
    # Voice message
    speak("Everyone who is watching this video, Please Subscribe to our channel How To Manual for interesting tutorials and information.")
    
    # Open Start Menu and launch Chrome
    pyautogui.hotkey('win')
    time.sleep(1)
    speak("Opening your browser")
    pyautogui.typewrite('chrome', 0.1)
    pyautogui.press('enter')
    time.sleep(2)
    
    # Open YouTube
    speak("Opening YouTube")
    pyautogui.typewrite('youtube.com', 0.1)
    pyautogui.press('enter')
    time.sleep(3)
    
    # Search for channel
    speak("Clicking on the search bar")
    pyautogui.click(x=806, y=125)
    pyautogui.typewrite('How To Manual', 0.1)
    pyautogui.press('enter')
    time.sleep(3)
    
    # Locate channel
    speak("Here, you will see our channel")
    pyautogui.moveTo(971, 314, 1)
    pyautogui.moveTo(1688, 314, 1)
    
    # Click subscribe
    speak("Click here to subscribe")
    pyautogui.click(x=1688, y=314)
    
    # If channel not visible
    speak("If you do not see our channel, click on filter")
    pyautogui.click(x=490, y=201)
    speak("Now click on channel filter")
    pyautogui.click(x=712, y=361)
    
    # Try again
    speak("Here, you will surely see our channel")
    pyautogui.moveTo(971, 314, 1)
    pyautogui.moveTo(1688, 314, 1)
    speak("Click here to subscribe our channel")
    pyautogui.click(x=1688, y=314)


# Main Program
if __name__ == "__main__":
    wishMe()
    while True:
        query = takeCommand().lower()
        # speakUI(query)
        if 'jarvis' in query:
            print("Yes sir")
            speak("Yes sir")
        elif "type" in query:
            query= query.replace("type","")
            pyautogui.typewrite(f"{query}",0.1)

        elif "who are you" in query:
            print("My name is Jarvis")
            speak("My name is Jarvis")
            print("I can do everything that my creator programmed me to do")
            speak("I can do everything that my creator programmed me to do")

        elif "who created you" in query:
            print("I do not know his name, but I was created using Python language, in Visual Studio Code.")
            speak("I do not know his name, but I was created using Python language, in Visual Studio Code.")

        elif "what is" in query:
            try:
                speak("Searching Wikipedia...")
                query = query.replace("what is", "")
                results = wikipedia.summary(query, sentences=2)
                speak("According to Wikipedia")
                print(results)
                speak(results)
            except Exception:
                speak("Sorry, I could not find information on that.")

        elif "who is" in query:
            try:
                speak("Searching Wikipedia...")
                query = query.replace("who is", "")
                results = wikipedia.summary(query, sentences=2)
                speak("According to Wikipedia")
                print(results)
                speak(results)
            except Exception:
                speak("Sorry, I could not find information on that.")

        elif "just open google" in query:
            webbrowser.open("https://www.google.com")

        elif "search on google" in query:
            speak("What should I search?")
            qry = takeCommand().lower()
            webbrowser.open(f"https://www.google.com/search?q={qry}")
            try:
                results = wikipedia.summary(qry, sentences=1)
                speak(results)
            except:
                speak("Sorry, I could not find anything on Wikipedia.")

        elif "just open youtube" in query:
            webbrowser.open("https://www.youtube.com")

        elif "open youtube" in query:
            speak("What would you like to watch?")
            qrry = takeCommand().lower()
            wk.playonyt(qrry)

        elif "search on youtube" in query:
            query = query.replace("search on youtube", "")
            webbrowser.open(f"https://www.youtube.com/results?search_query={query}")

        elif "close browser" in query:
            os.system("taskkill /f /im msedge.exe")   # works for Edge
            os.system("taskkill /f /im chrome.exe")   # works for Chrome)
        elif "open paint" in query:  #13
            npath = "C:\\WINDOWS\\system32\\mspaint.exe"
            os.startfile(npath)

        elif "close paint" in query:  #14
            os.system("taskkill /f /im mspaint.exe")

        elif "open notepad" in query:  #15
            npath = "C:\\WINDOWS\\system32\\notepad.exe"
            os.startfile(npath)

        elif "close notepad" in query:  #16
            os.system("taskkill /f /im notepad.exe")

        elif "open command prompt" in query:  #17
            os.system("start cmd")

        elif "close command prompt" in query:  #18
            os.system("taskkill /f /im cmd.exe")

        elif "play music" in query:  #19
            music_dir = "E:\\Musics"
            songs = os.listdir(music_dir)
            os.startfile(os.path.join(music_dir, random.choice(songs)))
        elif 'play iron man movie' in query: #20
            npath = "E:\\Movies\\IronMan.mp4"   # <-- replace with actual movie path
            os.startfile(npath)

        elif 'close movie' in query: #21
            os.system("taskkill /f /im vlc.exe")

        elif 'close music' in query: #22
            os.system("taskkill /f /im vlc.exe")

        elif 'what is the time' in query: #23
            strTime = datetime.datetime.now().strftime("%H:%M:%S")
            speak(f"sir, the time is {strTime}")

        elif "shut down the system" in query: #24
            os.system("shutdown /s /t 5")

        elif "restart the system" in query: #25
            os.system("shutdown /r /t 5")

        elif "lock the system" in query: #26
            os.system("rundll32.exe powrprof.dll,SetSuspendState 0,1,0")

        elif "hibernate the system" in query: #27
            os.system("shutdown /h")
        elif "open camera" in query: #28
            cap = cv2.VideoCapture(0)
            while True:
                ret, img = cap.read()
                cv2.imshow('webcam', img)
                k = cv2.waitKey(50)
                if k == 27:  # ESC key
                    break
            cap.release()
            cv2.destroyAllWindows()

        elif "go to sleep" in query: #29
            speak("alright then, I am switching off")
            sys.exit()

        elif "take screenshot" in query: #30
            speak('tell me a name for the file')
            name = takeCommand().lower()
            time.sleep(3)
            img = pyautogui.screenshot()
            img.save(f"{name}.png")
            speak("screenshot saved")

        elif "calculate" in query: #31
            r = sr.Recognizer()
            with sr.Microphone() as source:
                speak("ready")
                print("Listening...")
                r.adjust_for_ambient_noise(source)
                audio = r.listen(source)
            my_string = r.recognize_google(audio)
            print(my_string)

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

            speak("your result is")
            speak(eval_binary_expr(*(my_string.split())))

        elif "what is my ip address" in query: #32
            speak("Checking")
            try:
                ipAdd = requests.get('https://api.ipify.org').text
                print(ipAdd)
                speak("your IP address is")
                speak(ipAdd)
            except Exception as e:
                speak("network is weak, please try again some time later")

        elif "volume up" in query: #33
            for i in range(10):
                pyautogui.press("volumeup")

        elif "volume down" in query: #34
            for i in range(10):
                pyautogui.press("volumedown")

        elif "mute" in query: #35
            pyautogui.press("volumemute")
       
        elif "subscribe" in query: #35
            subscribe_channel()










