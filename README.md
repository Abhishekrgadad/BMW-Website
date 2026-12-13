# BMW Website

[Explore the live site](https://bmw-i3-explore-50.sujay-4548.chatgpt.site/) · [Run locally](#run-locally) · [Edit the tour](#edit-the-tour) · [Deploy on Render](#deploy-on-render)

An interactive tour of the **BMW i3 50 xDrive** built with HTML, CSS and vanilla JavaScript. Scroll through nine scenes, from a close-up of the headlights to a cutaway of the electric drivetrain. Select a **+** marker to open a detail view and follow links to related parts.

[![Blue BMW i3 overlooking an alpine lake at dusk](assets/dusk.webp)](https://bmw-i3-explore-50.sujay-4548.chatgpt.site/)

## Explore the car

| Chapter | What to try |
| --- | --- |
| Overview | Play the driving film or open the specifications panel. |
| Exterior | Switch between front and rear lights, then compare four paint colours. |
| Interior | Replay the dashboard welcome sequence and preview four cabin finishes. |
| Performance | Pause the driving clip and inspect the two motors and battery in the cutaway. |
| Charging | Watch the 10–80% charging animation and compare fast and home charging. |

The tour has 19 connected detail views. For example, open the headlights, follow **Front storage**, then select **Fast charging** to see where the charging cable connects.

Scroll or swipe to move through the tour. **Page Up** and **Page Down** step through individual scenes. **Esc** closes a dialog or the mobile menu. Ambient sound starts muted. The tour respects your device’s reduced motion setting.

## Run locally

You need Git and Python 3.7 or later for these commands. You can preview the source directly. No package installation or API keys are required.

```sh
git clone https://github.com/Abhishekrgadad/BMW-Website.git
cd BMW-Website
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Refresh the page after editing a file. Press **Ctrl+C** in the terminal to stop the server.

## Edit the tour

| File | What it controls |
| --- | --- |
| [index.html](index.html) | Scene order, navigation, hotspot coordinates, dialogs and model notes |
| [style.css](style.css) | Layout, typography, responsive image crops and reduced motion styles |
| [main.js](main.js) | Scene transitions, detail views, colour choices, media playback and specifications |
| [assets/](assets/) | WebP images, MP4 clips, ambient audio, the BMW mark and Inter font |

### Add a hotspot

1. Add a key to `details` in `main.js` with the group, title, image name, description, related keys and an optional video name. Use file names without extensions.
2. Put the matching WebP image and any MP4 clip in `assets/`.
3. Add the key and its horizontal and vertical percentages to the scene’s `data-parts` attribute in `index.html`. For example, `rims,64,65` places the wheel marker 64% from the left and 65% from the top. Separate multiple entries with a semicolon.
4. Check the marker position on desktop and mobile, open the detail view and test each related link.

### Tune scrolling

The browser handles scrolling. `requestPaint()` schedules animation frames and `tick()` blends the outgoing and incoming scenes. Reversing direction during a transition reverses the blend. `prepare()` loads nearby images and videos in advance.

To adjust how far a visitor scrolls between scenes, change `positions` in `main.js`. Each value is a distance from the top in viewport heights. Keep one value per scene and update the zero-based `chapters` indexes if you reorder scenes.

## Deploy on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Abhishekrgadad/BMW-Website)

The button opens Render with this repository selected. Review the **bmw-i3-tour** static site from [render.yaml](render.yaml) and approve the deployment. The Blueprint uses manual deployments for future updates. To publish every push to `main`, change `autoDeployTrigger` to `commit` in the Blueprint.

If you prefer to connect the repository from Render’s **New → Static Site** screen, use these settings.

| Setting | Value |
| --- | --- |
| Repository | `Abhishekrgadad/BMW-Website` |
| Branch | `main` |
| Root directory | Leave blank |
| Build command | `bash build.sh` |
| Publish directory | `dist` |

### Preview the production build

From the repository root, run the following commands in Bash.

```sh
bash build.sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

[build.sh](build.sh) recreates `dist/` with the HTML, CSS, JavaScript and all assets. Edit the source files in the repository root because each build replaces the output directory.

Open [the cockpit](http://127.0.0.1:8000/#interior) and try the cabin swatches. Return to **Overview** to test the film. After publishing, repeat these checks at your Render URL.

## Sources and credits

This independent showcase uses European model figures. Equipment and availability vary by market. Range and charging figures depend on the vehicle configuration and driving or charging conditions.

- [BMW UK model guide](https://www.bmw.co.uk/en/all-models/3-series/saloon/bmw-i3-saloon.html)
- [BMW technical data](https://www.bmw.de/de/neufahrzeuge/3er/limousine/bmw-i3-limousine-technische-daten.html)
- [BMW Group PressClub](https://www.press.bmwgroup.com/global/article/detail/T0460993EN/the-new-bmw-3-series)

The opening scene is AI-generated. The vehicle photography, video footage and technical artwork come from BMW. BMW trademarks and third-party media belong to their respective owners. Check permissions before redistributing them. Inter is included under the [SIL Open Font License](assets/inter-license.txt).
