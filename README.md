# Learning Portal

Math Missions: a short-session study app with a parent dashboard.

- `index.html` is the student app. It needs a one-time setup code on each device.
- `parent.html` is the parent dashboard. It needs the parent login.
- `content.js` holds the topics, lessons and question types. Update this file to change what is studied.
- `config.js` holds the public database address and publishable key.
- `setup.sql` is the one-time database setup script.

No names or grades are stored in this repository. Study activity is stored in the database and is readable only by the parent login.
