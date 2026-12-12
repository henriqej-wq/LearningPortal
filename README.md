# Learning Portal

Learning Portal OH: a short-session study app with a parent portal.

- `index.html` is the student app. It needs a one-time setup code on each device.
- `parent.html` is the parent dashboard. It needs the parent login.
- The student app has a left navigation panel that lists every subject and chapter found in `content.js`.
- `content.js` holds the topics, lessons and question types. Update this file to change what is studied.
- `config.js` holds the public database address and publishable key.
- `setup.sql` and `setup2.sql` are the one-time database setup scripts.

No names or grades are stored in this repository. Study activity is stored in the database and is readable only by the parent login.
