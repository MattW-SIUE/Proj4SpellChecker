Matt Wilson CS 340
Welcome to my Project 4 Spell Checker Program.

Here's everything you need to get started:

1. This folder contains four items:
    - The current README.md file.
    - The spellchecker.js file containing the program code.
    - The index.html file that allows for the GUI formatting.
    - The dictionary.txt file containing all of the words that are compared using the sequence alignment chart.

2. You are required to have Python installed so that the local host can be built and used for the GUI. Without it, you will not be able to use the program GUI.

3. This program also assumes you are using VSCode. If you already have VSCode, launch it and open the Proj4SpellChecker folder.

4. Next, open the terminal and type:
    ```
    python -m http.server
    ```
    This will create a local host that will allow you to open a local webpage on your browser.

5. Next, you will vist `http://localhost:8000` in your browser of choice. This will bring up the page that has the interactive spell checker GUI.

6. Now, try a few words. Small words like time, meet, day work as well as longer ones such as checker or packed. Once you type in a word, it will spell check it and give you similarly structured words. You can also try entering incorrectly spelled word to see what words it might correct them to. It will give more accurate words higher up on the spell check dropdown.

7. Finally, when you've finished using the program, press CTRL + C in the terminal to stop the local host server.