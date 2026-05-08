# Instagram Follow Relationship Exporter and Analyzer

Quickly compare your Instagram `followers` and `followings` lists to see:
- who you follow but they do not follow back
- how many people follow you that you do not follow back

## Files
- `followers_script.js`: exports followers from browser console
- `followings_script.js`: exports followings from browser console
- `main.py`: compares exported JSON files

## Quick Start
1. Open Instagram in Chrome, go to your followers/following page, then open DevTools (`F12`).
2. In **Network**, copy a related request as fetch, then use its headers in `followers_script.js` and `followings_script.js`.
3. Open `followers_script.js`, copy the **entire file content**, paste it into the browser **Console**, and press **Enter**.
4. Repeat the same for `followings_script.js` (copy full content, paste in Console, run).
5. Wait for downloads to complete. You should get:
   - `followers.json`
   - `followings.json`
6. Put both files in the project root.
7. Run:

```bash
python3 main.py
```

## Privacy Note
Do not commit real exported data (`followers.json`, `followings.json`, account history snapshots) to a public repository.
