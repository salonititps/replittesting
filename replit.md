# Todo App — iOS & Android

A side-by-side mobile todo app project with two implementations:

- **SwiftUITodo/** — Original iOS app by Suyeol Jeon, built with SwiftUI (Swift 5.1, Xcode 11+)
- **AndroidTodo/** — Full Android port using Kotlin + Jetpack Compose + Room Database

## Running in Replit

Since these are native mobile apps, Replit serves a static web viewer at port 5000 (via `server.py` + `public/`) that presents both projects.

## To run the apps natively

- **Android**: Open `AndroidTodo/` in Android Studio, sync Gradle, run on emulator or device (API 24+)
- **iOS**: Open `SwiftUITodo/SwiftUITodo.xcodeproj` in Xcode 11+, run on simulator or device

## Architecture

### AndroidTodo
- Language: Kotlin
- UI: Jetpack Compose + Material 3
- Data: Room Database + ViewModel + StateFlow
- Min SDK: API 24

### SwiftUITodo
- Language: Swift 5.1
- UI: SwiftUI
- Data: UserDefaults
