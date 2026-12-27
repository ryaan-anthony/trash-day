# Trash Day
A trash truck game for Android and iPhone

Build a trash truck in the garage, then clean up a whole town: ten streets, 45 bins and one dump just outside of town. For young kids: no reading, no losing, no ads, no internet.

## How to play
- **Garage:** pick the truck, paint, wheels, face, horn and more, or tap the red dice for a surprise. The green arrow drives out.
- **Map:** touch a street and the truck drives there. Streets still to do are gray with their bins out; finished stretches turn green.
- **Street:** hold a finger ahead to drive. Touch a bin to empty it. Touch the back of the truck to crush the load, or the cab to honk.
- **Dump:** it glows once the truck is getting full. Touch the truck there to tip everything out.
- When every street is clean and the truck is empty, the town throws a party and a new trash day starts in the garage. The truck, the toys found and the day are saved on the phone.
- The newest finger is in charge, so a thumb that only holds the phone does not get in the way.

**For grown-ups:** hold a finger on the garage on the map for two seconds to start the day over and get back to the truck builder. The small "i" in the garage shows the sound credits.

## Layout
- `game/` the whole game (plain JavaScript on a canvas, no libraries, no build step). Serve this folder to play in a browser.
- `android/` a small full-screen app around it, which asks for no permissions.
- `ios/` the same for iPhone and iPad, as an Xcode project.
- `tools/playtest.py` plays the whole game in a browser: every part, every street, the dump and the party. Nothing is built unless it passes.
- `store/` artwork for a store listing.

## Get the app
On your phone, download `TrashDay.apk` from the [latest release](https://github.com/ryaan-anthony/trash-day/releases/latest) and open it. Pushing a tag such as `v1.1` tests and publishes a new one.

Every pull request and every push to `main` builds an APK: open the run under **Actions > Android** and download **TrashDay-apk**. To build it locally, run `./gradlew assembleRelease` in `android/`.

`android/app/sideload.keystore` only signs builds for installing on your own devices, and its password is public. A Google Play release needs a separate private key that is never committed.

## Put it on an iPhone
Apple only allows apps on an iPhone that are signed with your own Apple account, so this takes a Mac with Xcode:
1. Open `ios/TrashDay.xcodeproj`, select the **TrashDay** target, and under **Signing & Capabilities** choose your team (a free Apple ID works).
2. Connect the iPhone, pick it at the top of the window, and press Run.
3. The first time, allow it on the phone: turn on **Settings > Privacy & Security > Developer Mode**, then trust your account under **Settings > General > VPN & Device Management**.

With a free Apple ID the app stops opening after 7 days until you press Run again. The paid Apple Developer Program removes that limit and is needed for TestFlight and the App Store.

## Sounds
Sources and licenses are in [`game/sound/CREDITS.txt`](game/sound/CREDITS.txt). Some recordings require credit, so keep that file and the credits screen in the game.
